# Chrome Extension Implementation Guide

## Manifest.json Configuration

```json
{
  "manifest_version": 3,
  "name": "Budgee Gmail CRM Assistant",
  "version": "1.0.0",
  "description": "AI-powered financial advisor assistant for Gmail with CRM integration",
  
  "permissions": [
    "storage",
    "activeTab",
    "scripting",
    "identity",
    "https://mail.google.com/*",
    "https://gmail.com/*",
    "https://api.crmworkspace.com/*",
    "https://api.redtailtechnology.com/*",
    "https://*.salesforce.com/*",
    "https://*.force.com/*"
  ],

  "host_permissions": [
    "https://mail.google.com/*",
    "https://gmail.com/*"
  ],

  "background": {
    "service_worker": "background/service-worker.js"
  },

  "content_scripts": [
    {
      "matches": ["https://mail.google.com/*", "https://gmail.com/*"],
      "js": ["content/gmail-injector.js"],
      "css": ["assets/styles/budgee-panel.css"],
      "run_at": "document_end"
    }
  ],

  "action": {
    "default_popup": "popup/popup.html",
    "default_title": "Budgee Settings",
    "default_icon": {
      "16": "assets/icons/icon16.png",
      "32": "assets/icons/icon32.png",
      "48": "assets/icons/icon48.png",
      "128": "assets/icons/icon128.png"
    }
  },

  "icons": {
    "16": "assets/icons/icon16.png",
    "32": "assets/icons/icon32.png",
    "48": "assets/icons/icon48.png",
    "128": "assets/icons/icon128.png"
  },

  "web_accessible_resources": [
    {
      "resources": ["assets/styles/*", "assets/icons/*"],
      "matches": ["https://mail.google.com/*", "https://gmail.com/*"]
    }
  ],

  "oauth2": {
    "client_id": "your-oauth-client-id.googleusercontent.com",
    "scopes": [
      "https://www.googleapis.com/auth/gmail.readonly"
    ]
  }
}
```

## Background Service Worker

### service-worker.js
```javascript
// Background service worker for handling CRM API calls and data processing
import { CRMManager } from './crm-manager.js';
import { AIAnalyzer } from './ai-analyzer.js';
import { StorageManager } from './storage-manager.js';

class BudgeeServiceWorker {
  constructor() {
    this.crmManager = new CRMManager();
    this.aiAnalyzer = new AIAnalyzer();
    this.storageManager = new StorageManager();
    
    this.setupMessageHandlers();
    this.setupAlarms();
  }

  setupMessageHandlers() {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
      return true; // Keep message channel open for async response
    });
  }

  async handleMessage(message, sender, sendResponse) {
    try {
      switch (message.type) {
        case 'ANALYZE_EMAIL':
          const analysis = await this.analyzeEmail(message.payload);
          sendResponse({ success: true, data: analysis });
          break;
          
        case 'GET_CRM_DATA':
          const crmData = await this.getCRMData(message.payload);
          sendResponse({ success: true, data: crmData });
          break;
          
        case 'SYNC_CRM_TOKENS':
          await this.syncCRMTokens(message.payload);
          sendResponse({ success: true });
          break;
          
        case 'CREATE_ACTIVITY':
          const activity = await this.createActivity(message.payload);
          sendResponse({ success: true, data: activity });
          break;
          
        default:
          sendResponse({ success: false, error: 'Unknown message type' });
      }
    } catch (error) {
      console.error('Service worker error:', error);
      sendResponse({ success: false, error: error.message });
    }
  }

  async analyzeEmail(emailData) {
    // Get CRM context for sender
    const crmContext = await this.crmManager.getContactContext(emailData.sender.email);
    
    // Analyze email with AI
    const analysis = await this.aiAnalyzer.analyzeEmail(emailData, crmContext);
    
    return {
      ...analysis,
      crmContext,
      timestamp: Date.now()
    };
  }

  async getCRMData(params) {
    const { email, crmType } = params;
    return await this.crmManager.searchContact(email, crmType);
  }

  async syncCRMTokens(tokens) {
    await this.storageManager.secureStore('crm_tokens', tokens);
  }

  async createActivity(activityData) {
    const { crmType, contactId, activity } = activityData;
    return await this.crmManager.createActivity(crmType, contactId, activity);
  }

  setupAlarms() {
    // Setup periodic token refresh
    chrome.alarms.create('refresh-tokens', { periodInMinutes: 60 });
    
    chrome.alarms.onAlarm.addListener(async (alarm) => {
      if (alarm.name === 'refresh-tokens') {
        await this.refreshCRMTokens();
      }
    });
  }

  async refreshCRMTokens() {
    const tokens = await this.storageManager.getSecureData('crm_tokens');
    if (tokens) {
      await this.crmManager.refreshTokens(tokens);
    }
  }
}

// Initialize service worker
new BudgeeServiceWorker();
```

## Content Script Implementation

### gmail-injector.js
```javascript
// Content script for Gmail integration
class GmailBudgeeInjector {
  constructor() {
    this.isInjected = false;
    this.currentEmail = null;
    this.panel = null;
    
    this.init();
  }

  async init() {
    // Wait for Gmail to load
    await this.waitForGmail();
    
    // Inject Budgee panel
    this.injectBudgeePanel();
    
    // Setup email monitoring
    this.setupEmailMonitoring();
    
    // Setup Gmail event handlers
    this.setupGmailEventHandlers();
  }

  waitForGmail() {
    return new Promise((resolve) => {
      const checkGmail = () => {
        if (document.querySelector('.nH')) {
          resolve();
        } else {
          setTimeout(checkGmail, 100);
        }
      };
      checkGmail();
    });
  }

  injectBudgeePanel() {
    if (this.isInjected) return;

    // Create panel container
    this.panel = document.createElement('div');
    this.panel.id = 'budgee-panel';
    this.panel.className = 'budgee-panel';
    
    // Panel HTML structure
    this.panel.innerHTML = `
      <div class="budgee-header">
        <div class="budgee-logo">
          <div class="ai-indicator"></div>
          <span>Budgee Analysis</span>
        </div>
        <button class="budgee-toggle" id="budgee-minimize">−</button>
      </div>
      <div class="budgee-content" id="budgee-content">
        <div class="budgee-loading">
          <div class="loading-spinner"></div>
          <p>Select an email to see AI analysis</p>
        </div>
      </div>
    `;

    // Find Gmail container and inject
    const gmailContainer = document.querySelector('.nH');
    if (gmailContainer) {
      gmailContainer.appendChild(this.panel);
      this.isInjected = true;
    }

    // Setup panel event handlers
    this.setupPanelEventHandlers();
  }

  setupEmailMonitoring() {
    // Monitor for email selection changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList' || mutation.type === 'attributes') {
          this.checkForEmailChange();
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });
  }

  async checkForEmailChange() {
    const currentEmailData = this.extractCurrentEmail();
    
    if (currentEmailData && 
        (!this.currentEmail || this.currentEmail.id !== currentEmailData.id)) {
      this.currentEmail = currentEmailData;
      await this.analyzeCurrentEmail();
    }
  }

  extractCurrentEmail() {
    // Extract email data from Gmail DOM
    const emailContainer = document.querySelector('[data-message-id]');
    if (!emailContainer) return null;

    const messageId = emailContainer.getAttribute('data-message-id');
    const senderElement = emailContainer.querySelector('[email]');
    const subjectElement = document.querySelector('h2[data-thread-perm-id]');
    const bodyElement = emailContainer.querySelector('.ii.gt');
    const timestampElement = emailContainer.querySelector('.g3 span[title]');

    if (!senderElement || !subjectElement) return null;

    return {
      id: messageId,
      sender: {
        name: senderElement.getAttribute('name') || '',
        email: senderElement.getAttribute('email') || ''
      },
      subject: subjectElement.textContent || '',
      body: bodyElement?.textContent || '',
      timestamp: timestampElement?.getAttribute('title') || '',
      threadId: subjectElement.getAttribute('data-thread-perm-id')
    };
  }

  async analyzeCurrentEmail() {
    if (!this.currentEmail) return;

    // Show loading state
    this.showLoadingState();

    try {
      // Send email for analysis
      const response = await chrome.runtime.sendMessage({
        type: 'ANALYZE_EMAIL',
        payload: this.currentEmail
      });

      if (response.success) {
        this.displayAnalysis(response.data);
      } else {
        this.showError('Analysis failed: ' + response.error);
      }
    } catch (error) {
      console.error('Email analysis error:', error);
      this.showError('Failed to analyze email');
    }
  }

  showLoadingState() {
    const content = document.getElementById('budgee-content');
    if (content) {
      content.innerHTML = `
        <div class="budgee-loading">
          <div class="loading-spinner"></div>
          <p>Analyzing email...</p>
        </div>
      `;
    }
  }

  displayAnalysis(analysis) {
    const content = document.getElementById('budgee-content');
    if (!content) return;

    content.innerHTML = `
      <div class="priority-section">
        <h3>Priority Score</h3>
        <div class="priority-score">${analysis.priority || 'N/A'}</div>
        <p class="priority-reasoning">${analysis.reasoning || ''}</p>
      </div>
      
      <div class="crm-context">
        <h3>Client Context</h3>
        ${this.renderCRMContext(analysis.crmContext)}
      </div>
      
      <div class="suggested-response">
        <h3>Suggested Response</h3>
        <div class="response-text">${analysis.suggestedResponse || 'No suggestion available'}</div>
        <button class="btn-primary" onclick="this.useResponse()">Use Response</button>
      </div>
      
      <div class="workflow-section">
        <h3>Workflow</h3>
        ${this.renderWorkflow(analysis.workflow)}
      </div>
      
      <div class="tasks-section">
        <h3>Suggested Tasks</h3>
        ${this.renderTasks(analysis.tasks)}
      </div>
    `;
  }

  renderCRMContext(crmContext) {
    if (!crmContext || crmContext.length === 0) {
      return '<p>No CRM data found for this contact</p>';
    }

    return crmContext.map(context => `
      <div class="crm-entry">
        <h4>${context.crm_type}</h4>
        <p><strong>Name:</strong> ${context.name || 'N/A'}</p>
        <p><strong>Company:</strong> ${context.company || 'N/A'}</p>
        <p><strong>AUM:</strong> ${context.aum || 'N/A'}</p>
        <p><strong>Last Activity:</strong> ${context.lastActivity || 'N/A'}</p>
      </div>
    `).join('');
  }

  renderWorkflow(workflow) {
    if (!workflow) return '<p>No workflow identified</p>';
    
    return `
      <div class="workflow-info">
        <p><strong>Type:</strong> ${workflow.type}</p>
        <p><strong>Stage:</strong> ${workflow.stage || 'Not specified'}</p>
        <div class="workflow-progress">
          <!-- Workflow progress visualization -->
        </div>
      </div>
    `;
  }

  renderTasks(tasks) {
    if (!tasks || tasks.length === 0) {
      return '<p>No tasks suggested</p>';
    }

    return tasks.map(task => `
      <div class="task-item">
        <h4>${task.title}</h4>
        <p>${task.description}</p>
        <button class="btn-secondary" onclick="this.startTask('${task.id}')">
          Start Task
        </button>
      </div>
    `).join('');
  }

  setupGmailEventHandlers() {
    // Handle compose button clicks
    document.addEventListener('click', (event) => {
      if (event.target.matches('.T-I-KE')) { // Gmail compose button
        this.handleComposeClick();
      }
    });
  }

  setupPanelEventHandlers() {
    // Panel minimize/maximize
    const toggleBtn = document.getElementById('budgee-minimize');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        this.togglePanel();
      });
    }
  }

  togglePanel() {
    const panel = document.getElementById('budgee-panel');
    if (panel) {
      panel.classList.toggle('minimized');
    }
  }

  showError(message) {
    const content = document.getElementById('budgee-content');
    if (content) {
      content.innerHTML = `
        <div class="error-state">
          <p class="error-message">${message}</p>
          <button onclick="location.reload()">Retry</button>
        </div>
      `;
    }
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new GmailBudgeeInjector();
  });
} else {
  new GmailBudgeeInjector();
}
```

## CSS Styling

### budgee-panel.css
```css
/* Budgee Panel Styles */
.budgee-panel {
  position: fixed;
  top: 0;
  right: 0;
  width: 400px;
  height: 100vh;
  background: #ffffff;
  border-left: 1px solid #e0e0e0;
  z-index: 10000;
  font-family: 'Google Sans', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  overflow-y: auto;
  box-shadow: -2px 0 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease-in-out;
}

.budgee-panel.minimized {
  transform: translateX(350px);
}

.budgee-header {
  padding: 16px;
  background: linear-gradient(135deg, #4285f4, #34a853);
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e0e0e0;
}

.budgee-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.ai-indicator {
  width: 8px;
  height: 8px;
  background: #fff;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.budgee-toggle {
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.budgee-toggle:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.budgee-content {
  padding: 16px;
}

.budgee-loading {
  text-align: center;
  padding: 40px 20px;
}

.loading-spinner {
  width: 24px;
  height: 24px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #4285f4;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.priority-section {
  margin-bottom: 20px;
  padding: 16px;
  background: linear-gradient(135deg, #4285f4, #34a853);
  color: white;
  border-radius: 8px;
}

.priority-score {
  font-size: 32px;
  font-weight: bold;
  text-align: center;
  margin: 8px 0;
}

.priority-reasoning {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.crm-context,
.suggested-response,
.workflow-section,
.tasks-section {
  margin-bottom: 20px;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.crm-context h3,
.suggested-response h3,
.workflow-section h3,
.tasks-section h3 {
  margin: 0 0 12px 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.crm-entry {
  margin-bottom: 12px;
  padding: 12px;
  background: white;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.crm-entry h4 {
  margin: 0 0 8px 0;
  font-size: 14px;
  font-weight: 600;
  color: #4285f4;
}

.crm-entry p {
  margin: 4px 0;
  font-size: 13px;
  color: #666;
}

.response-text {
  background: white;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
  font-size: 14px;
  line-height: 1.4;
  margin-bottom: 12px;
}

.task-item {
  margin-bottom: 12px;
  padding: 12px;
  background: white;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.task-item h4 {
  margin: 0 0 8px 0;
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.task-item p {
  margin: 0 0 12px 0;
  font-size: 13px;
  color: #666;
}

.btn-primary,
.btn-secondary {
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary {
  background: #4285f4;
  color: white;
}

.btn-primary:hover {
  background: #3367d6;
}

.btn-secondary {
  background: white;
  color: #4285f4;
  border: 1px solid #4285f4;
}

.btn-secondary:hover {
  background: #f8f9fa;
}

.error-state {
  text-align: center;
  padding: 40px 20px;
}

.error-message {
  color: #d93025;
  margin-bottom: 16px;
}

/* Responsive adjustments */
@media (max-width: 1200px) {
  .budgee-panel {
    width: 350px;
  }
  
  .budgee-panel.minimized {
    transform: translateX(300px);
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .budgee-panel {
    background: #1f1f1f;
    border-left-color: #3c4043;
  }
  
  .crm-context,
  .suggested-response,
  .workflow-section,
  .tasks-section {
    background: #292a2d;
    border-color: #3c4043;
  }
  
  .crm-entry,
  .response-text,
  .task-item {
    background: #1f1f1f;
    border-color: #3c4043;
  }
  
  .crm-context h3,
  .suggested-response h3,
  .workflow-section h3,
  .tasks-section h3,
  .task-item h4 {
    color: #e8eaed;
  }
  
  .crm-entry p,
  .task-item p {
    color: #9aa0a6;
  }
}
```

This implementation provides a complete Chrome extension architecture with Gmail integration and CRM connectivity.