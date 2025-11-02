import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Password strength calculation
  const calculatePasswordStrength = (password) => {
    if (!password) return "";

    let strength = 0;
    const checks = {
      length: password.length >= 8,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };

    strength += checks.length ? 1 : 0;
    strength += checks.uppercase ? 1 : 0;
    strength += checks.lowercase ? 1 : 0;
    strength += checks.number ? 1 : 0;
    strength += checks.special ? 1 : 0;

    if (strength <= 2) return "weak";
    if (strength <= 3) return "medium";
    if (strength <= 4) return "good";
    return "strong";
  };

  // Get password strength color
  const getStrengthColor = () => {
    switch (passwordStrength) {
      case "weak":
        return "bg-red-500";
      case "medium":
        return "bg-yellow-500";
      case "good":
        return "bg-blue-500";
      case "strong":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  // Get password strength width
  const getStrengthWidth = () => {
    switch (passwordStrength) {
      case "weak":
        return "w-1/4";
      case "medium":
        return "w-2/4";
      case "good":
        return "w-3/4";
      case "strong":
        return "w-full";
      default:
        return "w-0";
    }
  };

  // Validation functions
  const validateName = (name) => {
    if (!name.trim()) return "Name is required";
    if (name.trim().length < 2) return "Name must be at least 2 characters";
    if (!/^[a-zA-Z\s]+$/.test(name)) return "Name can only contain letters";
    return "";
  };

  const validateEmail = (email) => {
    if (!email.trim()) return "Email is required";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Please enter a valid email address";
    return "";
  };

  const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 8) return "Password must be at least 8 characters";
    if (!/[A-Z]/.test(password))
      return "Password must contain at least one uppercase letter";
    if (!/[a-z]/.test(password))
      return "Password must contain at least one lowercase letter";
    if (!/[0-9]/.test(password))
      return "Password must contain at least one number";
    return "";
  };

  const validateConfirmPassword = (confirmPassword, password) => {
    if (!confirmPassword) return "Please confirm your password";
    if (confirmPassword !== password) return "Passwords do not match";
    return "";
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for this field
    setErrors((prev) => ({ ...prev, [name]: "" }));

    // Calculate password strength in real-time
    if (name === "password") {
      setPasswordStrength(calculatePasswordStrength(value));
    }
  };

  // Handle blur for inline validation
  const handleBlur = (e) => {
    const { name, value } = e.target;
    let error = "";

    switch (name) {
      case "name":
        error = validateName(value);
        break;
      case "email":
        error = validateEmail(value);
        break;
      case "password":
        error = validatePassword(value);
        break;
      case "confirmPassword":
        error = validateConfirmPassword(value, formData.password);
        break;
      default:
        break;
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    const newErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      password: validatePassword(formData.password),
      confirmPassword: validateConfirmPassword(
        formData.confirmPassword,
        formData.password,
      ),
    };

    setErrors(newErrors);

    // Check if there are any errors
    const hasErrors = Object.values(newErrors).some((error) => error !== "");
    if (hasErrors) return;

    // Submit form
    setIsSubmitting(true);

    try {
      // TODO: Add your API call here
      // const response = await fetch('/api/auth/register', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     name: formData.name,
      //     email: formData.email,
      //     password: formData.password
      //   })
      // });

      console.log("Form submitted:", {
        name: formData.name,
        email: formData.email,
      });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      alert("Account created successfully!");
    } catch (error) {
      console.error("Signup error:", error);
      setErrors((prev) => ({
        ...prev,
        submit: "Failed to create account. Please try again.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Password requirements checker
  const passwordChecks = [
    { label: "At least 8 characters", test: formData.password.length >= 8 },
    { label: "One uppercase letter", test: /[A-Z]/.test(formData.password) },
    { label: "One lowercase letter", test: /[a-z]/.test(formData.password) },
    { label: "One number", test: /[0-9]/.test(formData.password) },
    {
      label: "One special character",
      test: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password),
    },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-3xl border-2 border-white/20 bg-white/10 p-8 backdrop-blur-lg">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-linear-to-br from-cyan-500 to-blue-600">
              <FaUser className="text-4xl text-white" />
            </div>
            <h2 className="mb-2 text-3xl font-bold text-white">
              Create Account
            </h2>
            <p className="text-gray-300">
              Join TicTacToe Pro and start playing!
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block font-medium text-white"
              >
                Full Name
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <FaUser className="text-gray-400" />
                </div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Enter your full name"
                  aria-label="Full Name"
                  aria-required="true"
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`w-full rounded-xl border-2 bg-white/10 py-3 pr-4 pl-12 text-white placeholder-gray-400 transition-colors duration-300 focus:outline-none ${
                    errors.name
                      ? "border-red-400 focus:border-red-400"
                      : " border-white/20 focus:border-cyan-400"
                  }`}
                />
              </div>
              {errors.name && (
                <p
                  id="name-error"
                  className="mt-2 flex items-center text-sm text-red-400"
                  role="alert"
                >
                  <FaTimesCircle className="mr-1" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block font-medium text-white"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <FaEnvelope className="text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="your.email@example.com"
                  aria-label="Email Address"
                  aria-required="true"
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`w-full rounded-xl border-2 bg-white/10 py-3 pr-4 pl-12 text-white placeholder-gray-400 transition-colors duration-300 focus:outline-none ${
                    errors.email
                      ? "border-red-400 focus:border-red-400"
                      : " border-white/20 focus:border-cyan-400"
                  }`}
                />
              </div>
              {errors.email && (
                <p
                  id="email-error"
                  className="mt-2 flex items-center text-sm text-red-400"
                  role="alert"
                >
                  <FaTimesCircle className="mr-1" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block font-medium text-white"
              >
                Password
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Create a strong password"
                  aria-label="Password"
                  aria-required="true"
                  aria-invalid={errors.password ? "true" : "false"}
                  aria-describedby={
                    errors.password ? "password-error" : "password-requirements"
                  }
                  className={`w-full rounded-xl border-2 bg-white/10 py-3 pr-12 pl-12 text-white placeholder-gray-400 transition-colors duration-300 focus:outline-none ${
                    errors.password
                      ? "border-red-400 focus:border-red-400"
                      : " border-white/20 focus:border-cyan-400"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 transition-colors duration-300 hover:text-white"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="mt-2">
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm text-gray-300">
                      Password Strength:
                    </span>
                    <span
                      className={`text-sm font-semibold capitalize ${
                        passwordStrength === "weak"
                          ? "text-red-400"
                          : passwordStrength === "medium"
                            ? "text-yellow-400"
                            : passwordStrength === "good"
                              ? "text-blue-400"
                              : "text-green-400"
                      }`}
                    >
                      {passwordStrength}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-700">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${getStrengthColor()} ${getStrengthWidth()}`}
                    ></div>
                  </div>
                </div>
              )}

              {/* Password Requirements */}
              {formData.password && (
                <div id="password-requirements" className="mt-3 space-y-1">
                  {passwordChecks.map((check, index) => (
                    <div key={index} className="flex items-center text-sm">
                      {check.test ? (
                        <FaCheckCircle className="mr-2 text-green-400" />
                      ) : (
                        <FaTimesCircle className="mr-2 text-gray-500" />
                      )}
                      <span
                        className={
                          check.test ? "text-green-400" : "text-gray-400"
                        }
                      >
                        {check.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {errors.password && (
                <p
                  id="password-error"
                  className="mt-2 flex items-center text-sm text-red-400"
                  role="alert"
                >
                  <FaTimesCircle className="mr-1" />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block font-medium text-white"
              >
                Confirm Password
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                  <FaLock className="text-gray-400" />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Re-enter your password"
                  aria-label="Confirm Password"
                  aria-required="true"
                  aria-invalid={errors.confirmPassword ? "true" : "false"}
                  aria-describedby={
                    errors.confirmPassword
                      ? "confirm-password-error"
                      : undefined
                  }
                  className={`w-full rounded-xl border-2 bg-white/10 py-3 pr-12 pl-12 text-white placeholder-gray-400 transition-colors duration-300 focus:outline-none ${
                    errors.confirmPassword
                      ? "border-red-400 focus:border-red-400"
                      : " border-white/20 focus:border-pink-400"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 transition-colors duration-300 hover:text-white"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p
                  id="confirm-password-error"
                  className="mt-2 flex items-center text-sm text-red-400"
                  role="alert"
                >
                  <FaTimesCircle className="mr-1" />
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            {/* Submit Error */}
            {errors.submit && (
              <div
                className="rounded-xl border border-red-400 bg-red-500/20 p-3 text-sm text-red-400"
                role="alert"
              >
                {errors.submit}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-6 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:from-cyan-600 hover:to-blue-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="mr-3 -ml-1 h-5 w-5 animate-spin text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Creating Account...
                </>
              ) : (
                "Create Account"
              )}
            </button>

            {/* Login Link */}
            <div className="text-center">
              <p className="text-gray-300">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-cyan-400 transition-colors duration-300 hover:text-cyan-300"
                >
                  Log in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
