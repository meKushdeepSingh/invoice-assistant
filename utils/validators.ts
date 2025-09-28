export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  // Remove all non-digits
  const cleanPhone = phone.replace(/\D/g, "");
  // Check if it's a valid US phone number (10 digits) or international (7-15 digits)
  return cleanPhone.length >= 7 && cleanPhone.length <= 15;
};

export const validatePassword = (
  password: string
): {
  isValid: boolean;
  errors: string[];
} => {
  const errors: string[] = [];

  if (password.length < 8) {
    errors.push("Password must be at least 8 characters long");
  }

  if (!/(?=.*[a-z])/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  }

  if (!/(?=.*[A-Z])/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  }

  if (!/(?=.*\d)/.test(password)) {
    errors.push("Password must contain at least one number");
  }

  if (!/(?=.*[@$!%*?&])/.test(password)) {
    errors.push("Password must contain at least one special character");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const validateOTP = (otp: string): boolean => {
  // OTP should be 6 digits
  return /^\d{6}$/.test(otp);
};

export const formatPhoneNumber = (phone: string): string => {
  // Remove all non-digits
  const cleanPhone = phone.replace(/\D/g, "");

  // Format US phone numbers
  if (cleanPhone.length === 10) {
    return `(${cleanPhone.slice(0, 3)}) ${cleanPhone.slice(
      3,
      6
    )}-${cleanPhone.slice(6)}`;
  }

  // For international numbers, just add spaces every 3 digits
  return cleanPhone.replace(/(\d{3})(?=\d)/g, "$1 ");
};

export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, "");
};







