import requests
import sys
from datetime import datetime
import json

class FOSCCAPITester:
    def __init__(self, base_url="https://quant-research-hub-1.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if endpoint else f"{self.api_url}/"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:300]}...")
                self.failed_tests.append({
                    'test': name,
                    'expected': expected_status,
                    'actual': response.status_code,
                    'response': response.text[:300]
                })

            return success, response.json() if response.headers.get('content-type', '').startswith('application/json') else response.text

        except requests.exceptions.RequestException as e:
            print(f"❌ Failed - Network Error: {str(e)}")
            self.failed_tests.append({
                'test': name,
                'error': str(e)
            })
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                'test': name,
                'error': str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        return self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )

    def test_status_endpoints(self):
        """Test status check endpoints"""
        # Test POST status
        test_data = {
            "client_name": f"test_client_{datetime.now().strftime('%H%M%S')}"
        }
        
        success, response = self.run_test(
            "Create Status Check",
            "POST",
            "status",
            200,
            data=test_data
        )
        
        if success:
            # Test GET status
            self.run_test(
                "Get Status Checks",
                "GET",
                "status",
                200
            )
        
        return success

    def test_contact_form_submission(self):
        """Test contact form submission"""
        test_data = {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "company": "Test Company",
            "message": "This is a test message for FOSCC Capital",
            "newsletter": True
        }
        
        success, response = self.run_test(
            "Submit Contact Form",
            "POST",
            "contact",
            200,
            data=test_data
        )
        
        if success:
            # Test GET contact submissions
            self.run_test(
                "Get Contact Submissions",
                "GET",
                "contact",
                200
            )
        
        return success

    def test_contact_form_without_newsletter(self):
        """Test contact form submission without newsletter"""
        test_data = {
            "name": "Jane Smith",
            "email": "jane.smith@example.com",
            "message": "Another test message",
            "newsletter": False
        }
        
        return self.run_test(
            "Submit Contact Form (No Newsletter)",
            "POST",
            "contact",
            200,
            data=test_data
        )

    def test_newsletter_subscription(self):
        """Test newsletter subscription"""
        test_data = {
            "email": f"newsletter.test.{datetime.now().strftime('%H%M%S')}@example.com"
        }
        
        success, response = self.run_test(
            "Subscribe to Newsletter",
            "POST",
            "newsletter",
            200,
            data=test_data
        )
        
        if success:
            # Test GET newsletter subscriptions
            self.run_test(
                "Get Newsletter Subscriptions",
                "GET",
                "newsletter",
                200
            )
        
        return success

    def test_duplicate_newsletter_subscription(self):
        """Test duplicate newsletter subscription (should fail)"""
        test_email = "duplicate.test@example.com"
        
        # First subscription
        test_data = {"email": test_email}
        self.run_test(
            "First Newsletter Subscription",
            "POST",
            "newsletter",
            200,
            data=test_data
        )
        
        # Duplicate subscription (should fail)
        return self.run_test(
            "Duplicate Newsletter Subscription",
            "POST",
            "newsletter",
            400,  # Should return 400 for duplicate
            data=test_data
        )

    def test_invalid_email_formats(self):
        """Test invalid email formats"""
        invalid_emails = [
            {"name": "Test", "email": "invalid-email", "message": "Test"},
            {"name": "Test", "email": "test@", "message": "Test"},
            {"name": "Test", "email": "@example.com", "message": "Test"}
        ]
        
        all_passed = True
        for i, data in enumerate(invalid_emails):
            success, _ = self.run_test(
                f"Invalid Email Format {i+1}",
                "POST",
                "contact",
                422,  # Should return 422 for validation error
                data=data
            )
            if not success:
                all_passed = False
        
        return all_passed

def main():
    print("🚀 Starting FOSCC Capital API Testing...")
    print("=" * 60)
    
    # Setup
    tester = FOSCCAPITester()
    
    # Run all tests
    print("\n📋 Running Backend API Tests...")
    
    # Test basic endpoints
    tester.test_root_endpoint()
    tester.test_status_endpoints()
    
    # Test contact form functionality
    tester.test_contact_form_submission()
    tester.test_contact_form_without_newsletter()
    
    # Test newsletter functionality
    tester.test_newsletter_subscription()
    tester.test_duplicate_newsletter_subscription()
    
    # Test validation
    tester.test_invalid_email_formats()
    
    # Print final results
    print("\n" + "=" * 60)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.failed_tests:
        print(f"\n❌ Failed Tests ({len(tester.failed_tests)}):")
        for i, failure in enumerate(tester.failed_tests, 1):
            print(f"   {i}. {failure['test']}")
            if 'expected' in failure:
                print(f"      Expected: {failure['expected']}, Got: {failure['actual']}")
            if 'error' in failure:
                print(f"      Error: {failure['error']}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"\n🎯 Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())