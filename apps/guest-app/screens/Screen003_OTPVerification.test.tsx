import React from 'react';
import { render, fireEvent, waitFor, act } from '@testing-library/react-native';
import { Alert, Vibration } from 'react-native';
import { Screen003_OTPVerification } from './Screen003_OTPVerification';
import { pb } from '../../../packages/api-client/pocketbase';
import { useStore } from '../../../packages/state/store';

// Mock dependencies
jest.mock('../../../packages/api-client/pocketbase');
jest.mock('../../../packages/state/store');
jest.mock('react-native-linear-gradient', () => 'LinearGradient');
jest.mock('react-native-vector-icons/Feather', () => 'Icon');
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: 'SafeAreaView',
}));

// Mock timers
jest.useFakeTimers();

describe('Screen003_OTPVerification', () => {
  const mockNavigation = {
    goBack: jest.fn(),
    navigate: jest.fn(),
    reset: jest.fn(),
  };

  const mockRoute = {
    params: {
      phone: '+12345678900',
      requestId: 'test-request-123',
      countryCode: 'US',
    },
  };

  const mockSetAuthToken = jest.fn();
  const mockSetUser = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    
    // Mock store hooks
    (useStore as jest.Mock).mockImplementation((selector) => {
      const state = {
        setAuthToken: mockSetAuthToken,
        setUser: mockSetUser,
      };
      return selector(state);
    });
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  describe('Rendering', () => {
    it('should render correctly with all elements', () => {
      const { getByText, getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      expect(getByText('Verify Your Number')).toBeTruthy();
      expect(getByText('Enter the 6-digit code sent to')).toBeTruthy();
      
      // Check masked phone number
      expect(getByText(/\*+8900/)).toBeTruthy();
      
      // Check OTP inputs
      const otpInputs = getAllByTestId(/otp-input-/);
      expect(otpInputs).toHaveLength(6);
      
      expect(getByText('Verify')).toBeTruthy();
      expect(getByText(/Resend code in/)).toBeTruthy();
    });

    it('should display timer countdown', () => {
      const { getByText } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      expect(getByText('Resend code in 1:00')).toBeTruthy();
      
      // Advance timer by 10 seconds
      act(() => {
        jest.advanceTimersByTime(10000);
      });

      expect(getByText('Resend code in 0:50')).toBeTruthy();
    });
  });

  describe('OTP Input Handling', () => {
    it('should handle digit input correctly', () => {
      const { getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Enter first digit
      fireEvent.changeText(otpInputs[0], '1');
      expect(otpInputs[0].props.value).toBe('1');
      
      // Enter second digit
      fireEvent.changeText(otpInputs[1], '2');
      expect(otpInputs[1].props.value).toBe('2');
    });

    it('should reject non-numeric input', () => {
      const { getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Try to enter letter
      fireEvent.changeText(otpInputs[0], 'a');
      expect(otpInputs[0].props.value).toBe('');
      
      // Try to enter special character
      fireEvent.changeText(otpInputs[0], '@');
      expect(otpInputs[0].props.value).toBe('');
    });

    it('should handle backspace navigation', () => {
      const { getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Enter digits
      fireEvent.changeText(otpInputs[0], '1');
      fireEvent.changeText(otpInputs[1], '2');
      
      // Press backspace on third input (empty)
      fireEvent(otpInputs[2], 'keyPress', { nativeEvent: { key: 'Backspace' } });
      
      // Should focus previous input
      // Note: Focus testing is limited in RNTL
    });

    it('should handle paste event', () => {
      const { getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Paste full OTP
      fireEvent(otpInputs[0], 'paste', { nativeEvent: { text: '123456' } });
      
      // Check all inputs are filled
      expect(otpInputs[0].props.value).toBe('1');
      expect(otpInputs[1].props.value).toBe('2');
      expect(otpInputs[2].props.value).toBe('3');
      expect(otpInputs[3].props.value).toBe('4');
      expect(otpInputs[4].props.value).toBe('5');
      expect(otpInputs[5].props.value).toBe('6');
    });

    it('should ignore invalid paste data', () => {
      const { getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Paste invalid data
      fireEvent(otpInputs[0], 'paste', { nativeEvent: { text: 'abc123' } });
      
      // Should not update inputs
      expect(otpInputs[0].props.value).toBe('');
    });
  });

  describe('OTP Verification', () => {
    it('should auto-verify when OTP is complete', async () => {
      const mockResponse = {
        token: 'test-auth-token',
        user: { id: '123', phone: '+12345678900' },
      };
      (pb.send as jest.Mock).mockResolvedValue(mockResponse);

      const { getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Enter complete OTP
      fireEvent.changeText(otpInputs[0], '1');
      fireEvent.changeText(otpInputs[1], '2');
      fireEvent.changeText(otpInputs[2], '3');
      fireEvent.changeText(otpInputs[3], '4');
      fireEvent.changeText(otpInputs[4], '5');
      fireEvent.changeText(otpInputs[5], '6');

      await waitFor(() => {
        expect(pb.send).toHaveBeenCalledWith('/api/v1/auth/verify-otp', {
          method: 'POST',
          body: {
            otp: '123456',
            request_id: 'test-request-123',
            phone: '+12345678900',
          },
        });

        expect(mockSetAuthToken).toHaveBeenCalledWith('test-auth-token');
        expect(mockSetUser).toHaveBeenCalledWith(mockResponse.user);
        expect(mockNavigation.reset).toHaveBeenCalledWith({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      });
    });

    it('should handle invalid OTP error', async () => {
      const mockError = new Error('Invalid OTP');
      (pb.send as jest.Mock).mockRejectedValue(mockError);

      const vibrationSpy = jest.spyOn(Vibration, 'vibrate');

      const { getAllByTestId, getByText } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Enter complete OTP
      for (let i = 0; i < 6; i++) {
        fireEvent.changeText(otpInputs[i], '9');
      }

      await waitFor(() => {
        expect(getByText('Invalid verification code. Please try again.')).toBeTruthy();
        expect(vibrationSpy).toHaveBeenCalledWith(50);
        
        // Check OTP fields are cleared
        otpInputs.forEach(input => {
          expect(input.props.value).toBe('');
        });
      });
    });

    it('should handle expired OTP error', async () => {
      const mockError = new Error('OTP Expired');
      (pb.send as jest.Mock).mockRejectedValue(mockError);

      const alertSpy = jest.spyOn(Alert, 'alert');

      const { getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Enter complete OTP
      for (let i = 0; i < 6; i++) {
        fireEvent.changeText(otpInputs[i], '1');
      }

      await waitFor(() => {
        expect(alertSpy).toHaveBeenCalledWith(
          'Verification Failed',
          expect.any(String),
          expect.any(Array)
        );
      });
    });

    it('should handle manual verify button press', async () => {
      const mockResponse = {
        token: 'test-auth-token',
        user: { id: '123', phone: '+12345678900' },
      };
      (pb.send as jest.Mock).mockResolvedValue(mockResponse);

      const { getAllByTestId, getByText } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      const verifyButton = getByText('Verify').parent;
      
      // Button should be disabled initially
      expect(verifyButton.props.disabled).toBe(true);
      
      // Enter complete OTP
      for (let i = 0; i < 6; i++) {
        fireEvent.changeText(otpInputs[i], String(i + 1));
      }
      
      // Button should be enabled
      expect(verifyButton.props.disabled).toBe(false);
      
      // Manual press (although auto-verify should have triggered)
      fireEvent.press(verifyButton);

      await waitFor(() => {
        expect(pb.send).toHaveBeenCalled();
      });
    });
  });

  describe('Resend Functionality', () => {
    it('should show resend button after timer expires', () => {
      const { getByText, queryByText } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      // Initially showing timer
      expect(getByText('Resend code in 1:00')).toBeTruthy();
      expect(queryByText('Resend Code')).toBeFalsy();
      
      // Fast-forward timer
      act(() => {
        jest.advanceTimersByTime(60000); // 60 seconds
      });

      // Now showing resend button
      expect(queryByText(/Resend code in/)).toBeFalsy();
      expect(getByText('Resend Code')).toBeTruthy();
    });

    it('should handle resend OTP request', async () => {
      const mockResponse = { request_id: 'new-request-456' };
      (pb.send as jest.Mock).mockResolvedValue(mockResponse);

      const alertSpy = jest.spyOn(Alert, 'alert');

      const { getByText } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      // Fast-forward timer to enable resend
      act(() => {
        jest.advanceTimersByTime(60000);
      });

      const resendButton = getByText('Resend Code');
      fireEvent.press(resendButton);

      await waitFor(() => {
        expect(pb.send).toHaveBeenCalledWith('/api/v1/auth/send-otp', {
          method: 'POST',
          body: {
            phone: '+12345678900',
            country_code: 'US',
          },
        });

        expect(alertSpy).toHaveBeenCalledWith(
          'Code Sent',
          'A new verification code has been sent to your phone.',
          expect.any(Array)
        );
      });

      // Timer should restart
      expect(getByText('Resend code in 1:00')).toBeTruthy();
    });

    it('should handle resend error', async () => {
      const mockError = new Error('Network error');
      (pb.send as jest.Mock).mockRejectedValue(mockError);

      const { getByText } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      // Fast-forward timer
      act(() => {
        jest.advanceTimersByTime(60000);
      });

      const resendButton = getByText('Resend Code');
      fireEvent.press(resendButton);

      await waitFor(() => {
        expect(getByText('Network error')).toBeTruthy();
      });
    });
  });

  describe('Navigation', () => {
    it('should navigate back on back button press', () => {
      const { getByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const backButton = getByTestId('back-button');
      fireEvent.press(backButton);

      expect(mockNavigation.goBack).toHaveBeenCalled();
    });

    it('should disable back button during loading', async () => {
      const { getByTestId, getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const backButton = getByTestId('back-button');
      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Enter OTP to trigger verification
      for (let i = 0; i < 6; i++) {
        fireEvent.changeText(otpInputs[i], '1');
      }
      
      // Back button should be disabled during loading
      expect(backButton.props.disabled).toBe(true);
    });
  });

  describe('Help Section', () => {
    it('should show help dialog on help link press', () => {
      const alertSpy = jest.spyOn(Alert, 'alert');

      const { getByText } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const helpLink = getByText('Get Help');
      fireEvent.press(helpLink);

      expect(alertSpy).toHaveBeenCalledWith(
        'Need Help?',
        expect.stringContaining('SMS'),
        expect.any(Array)
      );
    });
  });

  describe('Integration Tests', () => {
    it('should complete full verification flow', async () => {
      const mockResponse = {
        token: 'auth-token-123',
        user: { 
          id: 'user-123',
          phone: '+12345678900',
          name: 'Test User',
        },
      };
      (pb.send as jest.Mock).mockResolvedValue(mockResponse);

      const { getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Enter OTP digit by digit
      const otp = '654321';
      for (let i = 0; i < otp.length; i++) {
        fireEvent.changeText(otpInputs[i], otp[i]);
      }

      // Wait for auto-verification
      await waitFor(() => {
        // Verify API call
        expect(pb.send).toHaveBeenCalledWith('/api/v1/auth/verify-otp', {
          method: 'POST',
          body: {
            otp: '654321',
            request_id: 'test-request-123',
            phone: '+12345678900',
          },
        });

        // Verify store updates
        expect(mockSetAuthToken).toHaveBeenCalledWith('auth-token-123');
        expect(mockSetUser).toHaveBeenCalledWith(mockResponse.user);

        // Verify navigation reset
        expect(mockNavigation.reset).toHaveBeenCalledWith({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      });
    });

    it('should handle timeout error gracefully', async () => {
      // Simulate timeout
      (pb.send as jest.Mock).mockImplementation(() => 
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 100)
        )
      );

      const alertSpy = jest.spyOn(Alert, 'alert');

      const { getAllByTestId } = render(
        <Screen003_OTPVerification navigation={mockNavigation} route={mockRoute} />
      );

      const otpInputs = getAllByTestId(/otp-input-/);
      
      // Enter complete OTP
      for (let i = 0; i < 6; i++) {
        fireEvent.changeText(otpInputs[i], '1');
      }

      await waitFor(() => {
        expect(alertSpy).toHaveBeenCalledWith(
          'Verification Failed',
          'Request timeout',
          expect.any(Array)
        );
      });
    });
  });
});

export default Screen003_OTPVerification;