
const loginData = {
  validUsers: [
    {
      testId: 'LOGIN_DATA_001',
      description: 'Registered user email',
      email: process.env.TIA_LOGIN_EMAIL || '',
    },
    {
      testId: 'LOGIN_DATA_002',
      description: 'Registered user mobile number',
      mobile: process.env.TIA_LOGIN_MOBILE || '',
    }
  ],

  invalidUsers: [
    {
      testId: 'LOGIN_DATA_003',
      description: 'Invalid email format',
      email: 'invalid-email'
    },
    {
      testId: 'LOGIN_DATA_004',
      description: 'Email without domain',
      email: 'qauser@'
    },
    {
      testId: 'LOGIN_DATA_005',
      description: 'Email without username',
      email: '@example.com'
    }
  ],

  emptyUsers: [
    {
      testId: 'LOGIN_DATA_006',
      description: 'Empty email',
      email: ''
    },
    {
      testId: 'LOGIN_DATA_007',
      description: 'Empty mobile number',
      mobile: ''
    }
  ],

  boundaryUsers: [
    {
      testId: 'LOGIN_DATA_008',
      description: 'Uppercase email',
      email: 'QA.USER@EXAMPLE.COM'
    },
    {
      testId: 'LOGIN_DATA_009',
      description: 'Email with spaces',
      email: ' qa.user@example.com '
    }
  ]
};

module.exports = loginData;
