# Gmail Integration Specifications

## Overview
This document details how the Budgee Chrome Extension integrates with Gmail to provide AI-powered email analysis and CRM context.

## Gmail API Integration

### Gmail JavaScript API Access
```javascript
// manifest.json permissions
{
  "permissions": [
    "storage",
    "activeTab",
    "https://mail.google.com/*",
    "https://www.googleapis.com/*"
  ],
  "oauth2": {
    "client_id": "your-client-id.googleusercontent.com",
    "scopes": [
      "https://www.googleapis.com/auth/gmail.readonly",
      "https://www.googleapis.com/auth/gmail.compose"
    ]
  }
}
```

### Email Detection and Parsing
```javascript
class GmailEmailParser {
  constructor() {
    this.currentEmail = null;
    this.observers = [];
  }

  // Monitor Gmail DOM for email selection
  initializeEmailWatcher() {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          this.checkForNewEmail();
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Extract email data from Gmail DOM
  parseCurrentEmail() {
    const emailContainer = document.querySelector('[data-message-id]');
    if (!emailContainer) return null;

    const senderElement = emailContainer.querySelector('[email]');
    const subjectElement = document.querySelector('h2[data-thread-perm-id]');
    const bodyElement = emailContainer.querySelector('[data-message-id] .ii.gt');
    const timestampElement = emailContainer.querySelector('.g3 span[title]');

    return {
      id: emailContainer.getAttribute('data-message-id'),
      sender: {
        name: senderElement?.getAttribute('name') || '',
        email: senderElement?.getAttribute('email') || ''
      },
      subject: subjectElement?.textContent || '',
      body: bodyElement?.textContent || '',
      timestamp: timestampElement?.getAttribute('title') || '',
      threadId: document.querySelector('h2[data-thread-perm-id]')?.getAttribute('data-thread-perm-id')
    };
  }

  // Get email attachments
  getAttachments() {
    const attachmentElements = document.querySelectorAll('.aZo span[download_url]');
    return Array.from(attachmentElements).map(el => ({
      name: el.textContent,
      downloadUrl: el.getAttribute('download_url'),
      size: el.parentElement.querySelector('.SaUzee')?.textContent
    }));
  }
}
```

## DOM Injection Strategy

### Budgee Panel Injection
```javascript
class BudgeePanelInjector {
  constructor() {
    this.panel = null;
    this.isInjected = false;
  }

  // Inject Budgee panel into Gmail interface
  injectPanel() {
    if (this.isInjected) return;

    const gmailContainer = document.querySelector('.aeF');
    if (!gmailContainer) return;

    // Create panel container
    this.panel = document.createElement('div');
    this.panel.id = 'budgee-panel';
    this.panel.className = 'budgee-panel';
    
    // Insert panel HTML
    this.panel.innerHTML = this.getPanelHTML();
    
    // Add to Gmail DOM
    gmailContainer.appendChild(this.panel);
    
    // Apply styles
    this.injectStyles();
    
    this.isInjected = true;
  }

  getPanelHTML() {
    return `
      <div class="budgee-container">
        <div class="budgee-header">
          <div class="budgee-logo">
            <div class="ai-indicator"></div>
            <span>Budgee Analysis</span>
          </div>
          <button class="budgee-minimize">−</button>
        </div>
        <div class="budgee-content">
          <div id="priority-score" class="budgee-section"></div>
          <div id="client-context" class="budgee-section"></div>
          <div id="suggested-response" class="budgee-section"></div>
          <div id="workflow-diagram" class="budgee-section"></div>
          <div id="suggested-tasks" class="budgee-section"></div>
          <div id="crm-links" class="budgee-section"></div>
        </div>
      </div>
    `;
  }

  injectStyles() {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
      .budgee-panel {
        position: fixed;
        top: 0;
        right: 0;
        width: 400px;
        height: 100vh;
        background: #ffffff;
        border-left: 1px solid #e0e0e0;
        z-index: 9999;
        font-family: 'Google Sans', Roboto, sans-serif;
        overflow-y: auto;
      }
      
      .budgee-header {
        padding: 16px;
        border-bottom: 1px solid #e0e0e0;
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #f8f9fa;
      }
      
      .ai-indicator {
        width: 8px;
        height: 8px;
        background: #4285f4;
        border-radius: 50%;
        animation: pulse 2s infinite;
      }
      
      @keyframes pulse {
        0% { opacity: 1; }
        50% { opacity: 0.5; }
        100% { opacity: 1; }
      }
    `;
    document.head.appendChild(styleSheet);
  }
}
```

## Email Analysis Pipeline

### AI Analysis Workflow
```javascript
class EmailAnalyzer {
  constructor(crmClients) {
    this.crmClients = crmClients;
    this.analysisCache = new Map();
  }

  async analyzeEmail(emailData) {
    const cacheKey = `${emailData.sender.email}_${emailData.id}`;
    
    // Check cache first
    if (this.analysisCache.has(cacheKey)) {
      return this.analysisCache.get(cacheKey);
    }

    // Parallel processing
    const [
      sentimentAnalysis,
      workflowClassification,
      crmContext,
      priorityScore
    ] = await Promise.all([
      this.analyzeSentiment(emailData.body),
      this.classifyWorkflow(emailData.subject, emailData.body),
      this.getCRMContext(emailData.sender.email),
      this.calculatePriority(emailData)
    ]);

    const analysis = {
      sentiment: sentimentAnalysis,
      workflow: workflowClassification,
      crmContext: crmContext,
      priority: priorityScore,
      suggestedResponse: await this.generateResponse(emailData, crmContext),
      tasks: await this.generateTasks(workflowClassification, crmContext),
      timestamp: Date.now()
    };

    // Cache result
    this.analysisCache.set(cacheKey, analysis);
    
    return analysis;
  }

  async getCRMContext(email) {
    const contexts = await Promise.allSettled(
      this.crmClients.map(client => client.searchContactByEmail(email))
    );

    return contexts
      .filter(result => result.status === 'fulfilled' && result.value)
      .map(result => result.value);
  }

  analyzeSentiment(emailBody) {
    // Sentiment analysis logic
    const sentimentKeywords = {
      excited: ['excited', 'thrilled', 'looking forward', 'can\'t wait'],
      anxious: ['worried', 'concerned', 'nervous', 'anxious'],
      frustrated: ['frustrated', 'disappointed', 'upset', 'annoyed'],
      urgent: ['urgent', 'asap', 'immediately', 'time-sensitive']
    };

    let sentiment = 'neutral';
    let confidence = 0;

    for (const [emotion, keywords] of Object.entries(sentimentKeywords)) {
      const matches = keywords.filter(keyword => 
        emailBody.toLowerCase().includes(keyword.toLowerCase())
      ).length;
      
      if (matches > confidence) {
        sentiment = emotion;
        confidence = matches;
      }
    }

    return { sentiment, confidence };
  }

  classifyWorkflow(subject, body) {
    const workflowPatterns = {
      client_onboarding: [
        'welcome', 'getting started', 'new account', 'onboarding'
      ],
      meeting_preparation: [
        'meeting', 'appointment', 'review', 'consultation'
      ],
      client_service_requests: [
        'withdrawal', 'distribution', 'beneficiary', 'account update'
      ],
      document_management: [
        'documents', 'forms', 'paperwork', 'signature'
      ]
    };

    const text = `${subject} ${body}`.toLowerCase();
    
    for (const [workflow, patterns] of Object.entries(workflowPatterns)) {
      if (patterns.some(pattern => text.includes(pattern))) {
        return workflow;
      }
    }

    return 'other';
  }
}
```

## Response Generation

### AI-Powered Draft Creation
```javascript
class ResponseGenerator {
  constructor() {
    this.templates = new Map();
    this.loadTemplates();
  }

  async generateResponse(emailData, crmContext, workflow) {
    const template = this.templates.get(workflow);
    if (!template) return this.generateGenericResponse(emailData);

    // Context-aware response generation
    const context = {
      clientName: crmContext?.name || this.extractNameFromEmail(emailData.sender.email),
      clientValue: crmContext?.aum || 'N/A',
      lastActivity: crmContext?.lastActivity,
      recentTasks: crmContext?.recentTasks || []
    };

    return this.populateTemplate(template, context, emailData);
  }

  populateTemplate(template, context, emailData) {
    return template
      .replace('{{clientName}}', context.clientName)
      .replace('{{subject}}', emailData.subject)
      .replace('{{personalizedContent}}', this.generatePersonalizedContent(context))
      .replace('{{nextSteps}}', this.generateNextSteps(emailData.workflow));
  }

  loadTemplates() {
    this.templates.set('client_onboarding', `
Hi {{clientName}},

Thank you for your interest in working with us! I'm excited to help you get started.

{{personalizedContent}}

{{nextSteps}}

Best regards,
[Your Name]
    `);
    
    // Additional templates for other workflows...
  }
}
```

## Security and Privacy

### Data Handling
```javascript
class SecureDataHandler {
  constructor() {
    this.encryptionKey = null;
    this.initializeEncryption();
  }

  async initializeEncryption() {
    // Generate or retrieve encryption key
    this.encryptionKey = await this.getOrCreateEncryptionKey();
  }

  // Never store email content, only analysis results
  sanitizeEmailData(emailData) {
    return {
      id: emailData.id,
      sender: emailData.sender,
      subject: emailData.subject,
      timestamp: emailData.timestamp,
      // Body content is NOT stored
      bodyHash: this.hashContent(emailData.body) // Only hash for deduplication
    };
  }

  async encryptSensitiveData(data) {
    // Encrypt CRM tokens and sensitive information
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(JSON.stringify(data));
    
    const encrypted = await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv: crypto.getRandomValues(new Uint8Array(12)) },
      this.encryptionKey,
      dataBuffer
    );
    
    return encrypted;
  }
}
```

## Chrome Extension Communication

### Message Passing Architecture
```javascript
// Content Script to Background Script Communication
class ExtensionMessenger {
  constructor() {
    this.setupMessageHandlers();
  }

  // Send email analysis request to background script
  async requestEmailAnalysis(emailData) {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({
        type: 'ANALYZE_EMAIL',
        payload: emailData
      }, resolve);
    });
  }

  // Send CRM data request
  async requestCRMData(email, crmType) {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({
        type: 'GET_CRM_DATA',
        payload: { email, crmType }
      }, resolve);
    });
  }

  setupMessageHandlers() {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      switch (message.type) {
        case 'EMAIL_ANALYSIS_COMPLETE':
          this.handleAnalysisComplete(message.payload);
          break;
        case 'CRM_DATA_RECEIVED':
          this.handleCRMData(message.payload);
          break;
      }
    });
  }
}
```

## Performance Optimization

### Lazy Loading and Caching
```javascript
class PerformanceOptimizer {
  constructor() {
    this.observers = new Map();
    this.cache = new Map();
  }

  // Only analyze visible emails
  setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.analyzeEmailWhenVisible(entry.target);
        }
      });
    });

    return observer;
  }

  // Debounce email analysis
  debounceAnalysis(emailData, delay = 500) {
    clearTimeout(this.analysisTimeout);
    this.analysisTimeout = setTimeout(() => {
      this.analyzeEmail(emailData);
    }, delay);
  }

  // Preload CRM data for frequent contacts
  async preloadFrequentContacts() {
    const frequentContacts = await this.getFrequentContacts();
    
    // Background loading without blocking UI
    setTimeout(() => {
      frequentContacts.forEach(contact => {
        this.requestCrmData(contact.email);
      });
    }, 1000);
  }
}
```