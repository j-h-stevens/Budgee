# CRM API Specifications

## Overview
This document outlines the API integrations for Salesforce, Redtail, and Wealthbox CRMs within the Budgee Chrome Extension.

## Salesforce API Integration

### Authentication
- **Method**: OAuth 2.0 with PKCE
- **Scopes**: `api`, `refresh_token`, `offline_access`
- **Endpoint**: `https://login.salesforce.com/services/oauth2/authorize`

### Core APIs Used

#### 1. Account & Contact Retrieval
```javascript
// GET /services/data/v58.0/query/
// SOQL: SELECT Id, Name, Email, Phone, AccountValue__c FROM Contact WHERE Email = '{emailAddress}'

const getContactByEmail = async (email, accessToken, instanceUrl) => {
  const query = `SELECT Id, Name, Email, Phone, Account.Name, Account.Id, 
                        AUM__c, LastActivityDate, LeadSource 
                 FROM Contact 
                 WHERE Email = '${email}'`;
  
  const response = await fetch(`${instanceUrl}/services/data/v58.0/query/?q=${encodeURIComponent(query)}`, {
    headers: { 'Authorization': `Bearer ${accessToken}` }
  });
  
  return response.json();
};
```

#### 2. Opportunity Data
```javascript
// Get active opportunities for contact
const getOpportunities = async (contactId, accessToken, instanceUrl) => {
  const query = `SELECT Id, Name, Amount, StageName, CloseDate, Type 
                 FROM Opportunity 
                 WHERE ContactId = '${contactId}' 
                 AND IsClosed = false`;
  
  const response = await fetch(`${instanceUrl}/services/data/v58.0/query/?q=${encodeURIComponent(query)}`, {
    headers: { 'Authorization': `Bearer ${accessToken}` }
  });
  
  return response.json();
};
```

#### 3. Activity History
```javascript
// Get recent activities for contact
const getRecentActivities = async (contactId, accessToken, instanceUrl) => {
  const query = `SELECT Id, Subject, ActivityDate, Type, Description 
                 FROM Task 
                 WHERE WhoId = '${contactId}' 
                 ORDER BY ActivityDate DESC 
                 LIMIT 10`;
  
  const response = await fetch(`${instanceUrl}/services/data/v58.0/query/?q=${encodeURIComponent(query)}`, {
    headers: { 'Authorization': `Bearer ${accessToken}` }
  });
  
  return response.json();
};
```

#### 4. Create Activity
```javascript
// Log email interaction as activity
const createEmailActivity = async (contactId, subject, emailBody, accessToken, instanceUrl) => {
  const taskData = {
    WhoId: contactId,
    Subject: `Email: ${subject}`,
    Description: emailBody,
    ActivityDate: new Date().toISOString().split('T')[0],
    Type: 'Email',
    Status: 'Completed'
  };
  
  const response = await fetch(`${instanceUrl}/services/data/v58.0/sobjects/Task/`, {
    method: 'POST',
    headers: { 
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(taskData)
  });
  
  return response.json();
};
```

### Rate Limits
- **API Calls**: 15,000 calls per 24 hours (varies by Salesforce edition)
- **Bulk API**: Separate limits for bulk operations
- **Strategy**: Implement exponential backoff and request queuing

## Redtail API Integration

### Authentication
- **Method**: API Key Authentication
- **Header**: `X-API-KEY: {apiKey}`
- **Base URL**: `https://api.redtailtechnology.com/v1/`

### Core APIs Used

#### 1. Contact Search
```javascript
// GET /contacts/search
const searchContactByEmail = async (email, apiKey) => {
  const response = await fetch(`https://api.redtailtechnology.com/v1/contacts/search?email=${email}`, {
    headers: { 
      'X-API-KEY': apiKey,
      'Accept': 'application/json'
    }
  });
  
  return response.json();
};
```

#### 2. Contact Details
```javascript
// GET /contacts/{contactId}
const getContactDetails = async (contactId, apiKey) => {
  const response = await fetch(`https://api.redtailtechnology.com/v1/contacts/${contactId}`, {
    headers: { 
      'X-API-KEY': apiKey,
      'Accept': 'application/json'
    }
  });
  
  return response.json();
};
```

#### 3. Account Information
```javascript
// GET /contacts/{contactId}/accounts
const getContactAccounts = async (contactId, apiKey) => {
  const response = await fetch(`https://api.redtailtechnology.com/v1/contacts/${contactId}/accounts`, {
    headers: { 
      'X-API-KEY': apiKey,
      'Accept': 'application/json'
    }
  });
  
  return response.json();
};
```

#### 4. Activities
```javascript
// GET /contacts/{contactId}/activities
const getContactActivities = async (contactId, apiKey) => {
  const response = await fetch(`https://api.redtailtechnology.com/v1/contacts/${contactId}/activities?limit=20`, {
    headers: { 
      'X-API-KEY': apiKey,
      'Accept': 'application/json'
    }
  });
  
  return response.json();
};

// POST /activities
const createActivity = async (contactId, activityData, apiKey) => {
  const response = await fetch('https://api.redtailtechnology.com/v1/activities', {
    method: 'POST',
    headers: { 
      'X-API-KEY': apiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      contact_id: contactId,
      activity_type: 'Email',
      subject: activityData.subject,
      notes: activityData.notes,
      date: new Date().toISOString()
    })
  });
  
  return response.json();
};
```

### Rate Limits
- **Requests**: 1,000 requests per hour
- **Concurrent**: Maximum 5 concurrent requests
- **Strategy**: Request queuing with retry logic

## Wealthbox API Integration

### Authentication
- **Method**: OAuth 2.0 or Personal Access Token
- **Base URL**: `https://api.crmworkspace.com/v1/`
- **OAuth Endpoint**: `https://app.crmworkspace.com/oauth/authorize`
- **Token Endpoint**: `https://app.crmworkspace.com/oauth/token`
- **Scopes**: `login`, `data`
- **Rate Limiting**: 1 request/second over 5-minute period

### Core APIs Used

#### 1. Contact Search and Management
```javascript
// GET /v1/contacts - List all contacts with pagination
const getAllContacts = async (accessToken, page = 1, per_page = 25) => {
  const response = await fetch(`https://api.crmworkspace.com/v1/contacts?page=${page}&per_page=${per_page}`, {
    headers: { 
      'ACCESS_TOKEN': accessToken,
      'Accept': 'application/json'
    }
  });
  
  return response.json();
};

// GET /v1/contacts/{id} - Get specific contact
const getContactById = async (contactId, accessToken) => {
  const response = await fetch(`https://api.crmworkspace.com/v1/contacts/${contactId}`, {
    headers: { 
      'ACCESS_TOKEN': accessToken,
      'Accept': 'application/json'
    }
  });
  
  return response.json();
};
```

#### 2. Activity Stream and Task Management
```javascript
// GET /v1/activity - Get activity stream for workspace
const getActivityStream = async (accessToken, contactId) => {
  const url = contactId 
    ? `https://api.crmworkspace.com/v1/activity?contact=${contactId}`
    : `https://api.crmworkspace.com/v1/activity`;
    
  const response = await fetch(url, {
    headers: { 
      'ACCESS_TOKEN': accessToken,
      'Accept': 'application/json'
    }
  });
  
  return response.json();
};

// GET /v1/tasks - List tasks with filtering
const getContactTasks = async (contactId, accessToken) => {
  const response = await fetch(`https://api.crmworkspace.com/v1/tasks?contact=${contactId}`, {
    headers: { 
      'ACCESS_TOKEN': accessToken,
      'Accept': 'application/json'
    }
  });
  
  return response.json();
};

// POST /v1/tasks - Create new task
const createTask = async (taskData, accessToken) => {
  const response = await fetch('https://api.crmworkspace.com/v1/tasks', {
    method: 'POST',
    headers: { 
      'ACCESS_TOKEN': accessToken,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(taskData)
  });
  
  return response.json();
};
```

#### 3. OAuth Authentication Implementation
```javascript
// OAuth Flow Implementation
class WealthboxOAuth {
  constructor(clientId, clientSecret, redirectUri) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    this.redirectUri = redirectUri;
  }

  getAuthorizationUrl() {
    const params = new URLSearchParams({
      client_id: this.clientId,
      redirect_uri: this.redirectUri,
      response_type: 'code',
      scope: 'login data'
    });
    
    return `https://app.crmworkspace.com/oauth/authorize?${params}`;
  }

  async exchangeCodeForToken(authCode) {
    const response = await fetch('https://app.crmworkspace.com/oauth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: this.clientId,
        client_secret: this.clientSecret,
        code: authCode,
        grant_type: 'authorization_code',
        redirect_uri: this.redirectUri
      })
    });
    
    return response.json(); // Returns access_token, refresh_token, expires_in
  }

  async refreshToken(refreshToken) {
    const response = await fetch('https://app.crmworkspace.com/oauth/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        client_id: this.clientId,
        client_secret: this.clientSecret,
        grant_type: 'refresh_token',
        refresh_token: refreshToken
      })
    });
    
    return response.json();
  }
}
```

### Rate Limits
- **Requests**: 5,000 requests per hour
- **Burst**: 100 requests per minute
- **Strategy**: Token bucket algorithm with request throttling

## Unified CRM Client

### Interface Definition
```javascript
class CRMClient {
  constructor(crmType, credentials) {
    this.crmType = crmType;
    this.credentials = credentials;
  }

  async searchContactByEmail(email) {
    switch (this.crmType) {
      case 'salesforce':
        return await this.salesforceSearchContact(email);
      case 'redtail':
        return await this.redtailSearchContact(email);
      case 'wealthbox':
        return await this.wealthboxSearchContact(email);
      default:
        throw new Error(`Unsupported CRM type: ${this.crmType}`);
    }
  }

  async getContactDetails(contactId) { /* Implementation */ }
  async getContactAccounts(contactId) { /* Implementation */ }
  async getContactActivities(contactId) { /* Implementation */ }
  async createActivity(contactId, activityData) { /* Implementation */ }
}
```

### Error Handling
```javascript
class CRMError extends Error {
  constructor(message, crmType, statusCode, originalError) {
    super(message);
    this.crmType = crmType;
    this.statusCode = statusCode;
    this.originalError = originalError;
  }
}

const handleCRMError = (error, crmType) => {
  if (error.status === 401) {
    // Token expired, trigger re-authentication
    return new CRMError('Authentication required', crmType, 401, error);
  } else if (error.status === 429) {
    // Rate limit exceeded
    return new CRMError('Rate limit exceeded', crmType, 429, error);
  } else {
    return new CRMError('API request failed', crmType, error.status, error);
  }
};
```

## Data Mapping Standards

### Contact Data Model
```javascript
const standardContactModel = {
  id: String,           // CRM-specific ID
  name: String,         // Full name
  email: String,        // Primary email
  phone: String,        // Primary phone
  company: String,      // Company/Account name
  title: String,        // Job title
  aum: Number,          // Assets under management
  lastActivity: Date,   // Last interaction date
  source: String,       // Lead source
  tags: Array,          // Contact tags/categories
  customFields: Object  // CRM-specific custom fields
};
```

### Activity Data Model
```javascript
const standardActivityModel = {
  id: String,           // Activity ID
  type: String,         // Email, Call, Meeting, etc.
  subject: String,      // Activity subject
  description: String,  // Activity notes
  date: Date,          // Activity date
  completed: Boolean,   // Completion status
  contactId: String,    // Associated contact
  createdBy: String     // User who created activity
};
```

## API Response Caching

### Cache Strategy
```javascript
class CRMCache {
  constructor() {
    this.cache = new Map();
    this.ttl = 5 * 60 * 1000; // 5 minutes
  }

  set(key, data) {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }

  get(key) {
    const cached = this.cache.get(key);
    if (!cached) return null;
    
    if (Date.now() - cached.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }
    
    return cached.data;
  }
}
```