# Budgee Chrome Extension Architecture

## Overview
Budgee Chrome Extension transforms Gmail into an intelligent financial advisor assistant by integrating AI-powered email analysis with CRM data from Salesforce, Redtail, and Wealthbox.

## Architecture Components

### 1. Chrome Extension Structure
```
budgee-extension/
├── manifest.json           # Extension configuration
├── background/            
│   ├── service-worker.js  # Background scripts
│   └── crm-sync.js       # CRM data synchronization
├── content/              
│   ├── gmail-injector.js # Gmail DOM manipulation
│   └── budgee-panel.js   # AI analysis panel
├── popup/                
│   ├── popup.html        # Extension popup
│   ├── popup.js          # Popup logic
│   └── settings.js       # CRM configuration
├── shared/               
│   ├── api-client.js     # CRM API clients
│   ├── ai-engine.js      # Email analysis logic
│   └── storage.js        # Chrome storage utilities
└── assets/               
    ├── icons/            # Extension icons
    └── styles/           # CSS files
```

### 2. Gmail Integration
- **Content Script Injection**: Injects Budgee panel into Gmail interface
- **Email Detection**: Monitors Gmail for new emails and user selections
- **DOM Manipulation**: Adds AI analysis sidebar without disrupting Gmail functionality
- **Event Listeners**: Captures email open, reply, and compose events

### 3. AI Analysis Engine
- **Email Parsing**: Extracts sender, content, and context from Gmail
- **Sentiment Analysis**: Detects client emotional state and urgency
- **Workflow Classification**: Maps emails to financial advisory workflows
- **Response Generation**: Creates draft responses based on CRM context

### 4. CRM Integration Layer
- **Multi-CRM Support**: Unified interface for Salesforce, Redtail, Wealthbox
- **Data Synchronization**: Background sync of client data and interactions
- **OAuth Authentication**: Secure token-based CRM access
- **Caching Strategy**: Local storage for offline functionality

## CRM API Integration Details

### Wealthbox API Integration
- **Base URL**: `https://api.crmworkspace.com/v1/`
- **Authentication**: OAuth 2.0 or Personal Access Token
- **Rate Limiting**: 1 request/second over 5-minute sampling period
- **Data Format**: JSON/XML with CORS support

#### Key Endpoints
- `/me` - User profile information
- `/contacts` - Contact management with full CRUD operations
- `/activity` - Activity stream and interaction history
- `/tasks` - Task management
- `/opportunities` - Opportunity tracking
- `/notes` - Note management
- `/events` - Calendar events

#### Authentication Flow
```javascript
// OAuth Authorization URL
const authUrl = `https://app.crmworkspace.com/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=login+data`;

// Token Exchange
const tokenResponse = await fetch('https://app.crmworkspace.com/oauth/token', {
  method: 'POST',
  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({
    client_id: clientId,
    client_secret: clientSecret,
    code: authCode,
    grant_type: 'authorization_code',
    redirect_uri: redirectUri
  })
});
```

### Salesforce REST API Integration  
- **Base URL**: `{instance_url}/services/data/v60.0/`
- **Authentication**: OAuth 2.0 with PKCE
- **Query Language**: SOQL (Salesforce Object Query Language)
- **Rate Limits**: 15,000+ API calls per 24 hours (varies by edition)

#### Key Endpoints
- `/query/?q={SOQL}` - Execute SOQL queries
- `/sobjects/Contact/{Id}` - Contact record operations
- `/sobjects/Account/{Id}` - Account record operations  
- `/sobjects/Opportunity/` - Opportunity management
- `/sobjects/Task/` - Task creation and management
- `/sobjects/Event/` - Calendar event management

#### SOQL Query Examples
```javascript
// Find contact by email
const contactQuery = `SELECT Id, Name, Email, Phone, Account.Name, Account.Id FROM Contact WHERE Email = '${email}'`;

// Get opportunities for contact
const opportunityQuery = `SELECT Id, Name, Amount, StageName, CloseDate FROM Opportunity WHERE ContactId = '${contactId}' AND IsClosed = false`;

// Get recent activities
const activityQuery = `SELECT Id, Subject, ActivityDate, Type, Description FROM Task WHERE WhoId = '${contactId}' ORDER BY ActivityDate DESC LIMIT 10`;
```

### Redtail API Integration
- **Base URL**: `https://api.redtailtechnology.com/v1/`
- **Authentication**: API Key (X-API-KEY header)
- **Endpoints**: 100+ REST-based endpoints available
- **Access**: Requires application approval and API key

#### Key Endpoints (Based on Standard CRM Operations)
- `/contacts/search` - Contact search functionality
- `/contacts/{id}` - Individual contact operations
- `/contacts/{id}/accounts` - Account information for contact
- `/contacts/{id}/activities` - Activity history
- `/activities` - Create and manage activities
- `/opportunities` - Opportunity management
- `/workflows` - Workflow automation

#### API Access Requirements
- Business application with company details required
- API key issued after approval process
- Compliance with API Terms of Use
- Integration partnership options available

## Security Architecture

### Authentication Flow
1. **CRM OAuth**: Each CRM uses OAuth 2.0 (Wealthbox, Salesforce) or API Keys (Redtail)
2. **Token Storage**: Encrypted storage in Chrome extension storage
3. **Token Refresh**: Automatic token renewal for continuous access
4. **Permissions**: Minimal required permissions for each CRM

### Data Security
- **Encryption**: All stored data encrypted using Chrome's built-in encryption
- **No Data Persistence**: Email content not stored, only analysis results  
- **Secure Communication**: HTTPS only for all CRM API calls
- **Privacy Compliance**: GDPR and financial data protection standards

## Performance Considerations

### Optimization Strategies
- **Lazy Loading**: CRM data loaded only when needed
- **Background Sync**: Non-blocking CRM synchronization
- **Caching**: Intelligent caching of client data and analysis results
- **Rate Limiting**: Respect CRM API rate limits

### Resource Management
- **Memory Usage**: Efficient DOM manipulation and data structures
- **CPU Usage**: Asynchronous processing for AI analysis
- **Network Usage**: Batch API calls and delta synchronization

## Deployment Architecture

### Development Environment
- **Local Testing**: Chrome developer mode for extension testing
- **Mock APIs**: Local CRM API simulators for development
- **Hot Reload**: Development server for rapid iteration

### Production Distribution
- **Chrome Web Store**: Primary distribution channel
- **Enterprise Deployment**: Manual installation for enterprise clients
- **Auto-Updates**: Seamless updates through Chrome Web Store
- **Version Management**: Backward compatibility for API changes