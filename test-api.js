/**
 * Simple API test script
 * Test the Symptom Helper API endpoints
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:3001';

async function testAPI() {
  console.log('🧪 Testing Symptom Helper API...\n');

  try {
    // Test health check
    console.log('1. Testing health check...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check:', healthResponse.data.message);

    // Test API health check
    console.log('\n2. Testing API health check...');
    const apiHealthResponse = await axios.get(`${BASE_URL}/api/health`);
    console.log('✅ API health check:', apiHealthResponse.data.message);
    console.log('   Services:', apiHealthResponse.data.services);

    // Test common symptoms
    console.log('\n3. Testing common symptoms...');
    const commonSymptomsResponse = await axios.get(`${BASE_URL}/api/symptoms/common`);
    console.log('✅ Common symptoms retrieved:', commonSymptomsResponse.data.data.total, 'symptoms');

    // Test symptom analysis
    console.log('\n4. Testing symptom analysis...');
    const symptomAnalysisResponse = await axios.post(`${BASE_URL}/api/symptoms`, {
      symptoms: ['fever', 'cough', 'headache'],
      notes: 'Started yesterday evening, feeling worse today'
    });
    console.log('✅ Symptom analysis completed');
    console.log('   Rule-based suggestion:', symptomAnalysisResponse.data.data.rule_based.substring(0, 100) + '...');
    console.log('   AI suggestion:', symptomAnalysisResponse.data.data.ai_suggestion.substring(0, 100) + '...');
    console.log('   Severity level:', symptomAnalysisResponse.data.data.severity_level);

    // Test history
    console.log('\n5. Testing history retrieval...');
    const historyResponse = await axios.get(`${BASE_URL}/api/symptoms/history?limit=5`);
    console.log('✅ History retrieved:', historyResponse.data.data.logs.length, 'entries');
    console.log('   Total entries:', historyResponse.data.data.pagination.total);

    // Test root endpoint
    console.log('\n6. Testing root endpoint...');
    const rootResponse = await axios.get(`${BASE_URL}/`);
    console.log('✅ Root endpoint:', rootResponse.data.message);

    console.log('\n🎉 All tests passed! API is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Data:', error.response.data);
    }
    process.exit(1);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = testAPI;
