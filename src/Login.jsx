import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
  User,
  BookOpen,
  GraduationCap,
  Settings,
  ArrowLeft,
  Lock,
  Mail,
} from "lucide-react";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "student",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const roles = [
    {
      value: "student",
      label: "Student Login",
      icon: GraduationCap,
      color: "blue",
      description: "Access your grades and assignments",
    },
    {
      value: "parent",
      label: "Parent Login",
      icon: User,
      color: "green",
      description: "Monitor your child's progress",
    },
    {
      value: "teacher",
      label: "Teacher Login",
      icon: BookOpen,
      color: "purple",
      description: "Manage classes and students",
    },
    {
      value: "admin",
      label: "Admin Login",
      icon: Settings,
      color: "red",
      description: "School administration panel",
    },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError("");
  };

  const handleRoleSelect = (roleValue) => {
    setFormData((prev) => ({
      ...prev,
      role: roleValue,
    }));
    if (error) setError("");
  };

  const validateForm = () => {
    if (!formData.email.trim()) {
      setError("Please enter your email address");
      return false;
    }

    if (!formData.email.includes("@")) {
      setError("Please enter a valid email address");
      return false;
    }

    if (!formData.password) {
      setError("Please enter your password");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }

    return true;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const demoCredentials = {
        student: { email: "student@school.edu", password: "student123" },
        parent: { email: "parent@email.com", password: "parent123" },
        teacher: { email: "teacher@school.edu", password: "teacher123" },
        admin: { email: "admin@school.edu", password: "admin123" },
      };

      const validCredentials = demoCredentials[formData.role];

      if (
        formData.email === validCredentials.email &&
        formData.password === validCredentials.password
      ) {
        setSuccess(`Welcome! Redirecting to ${formData.role} dashboard...`);
        setTimeout(() => {
          console.log(`Redirecting to ${formData.role} dashboard`);
        }, 1000);
      } else {
        setError(
          "Invalid email or password. Please check your credentials and try again."
        );
      }
    } catch (err) {
      setError("Login failed. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();

    if (!forgotEmail.trim()) {
      setError("Please enter your email address");
      return;
    }

    if (!forgotEmail.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSuccess("Password reset instructions have been sent to your email.");
      setForgotEmail("");
      setTimeout(() => {
        setShowForgotPassword(false);
        setSuccess("");
      }, 3000);
    } catch (err) {
      setError("Failed to send reset email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const selectedRole = roles.find((role) => role.value === formData.role);

  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
              <Lock className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">Reset Password</h1>
            <p className="text-gray-600 mt-2">
              Enter your email to receive reset instructions
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form onSubmit={handleForgotPassword} className="space-y-6">
              <div>
                <label
                  htmlFor="forgotEmail"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    id="forgotEmail"
                    name="forgotEmail"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                    placeholder="Enter your email address"
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                  <p className="text-red-700 text-sm">{error}</p>
                </div>
              )}

              {success && (
                <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                  <p className="text-green-700 text-sm">{success}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    Sending...
                  </>
                ) : (
                  "Send Reset Instructions"
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForgotPassword(false);
                  setError("");
                  setSuccess("");
                }}
                className="w-full text-gray-600 hover:text-gray-800 py-2 flex items-center justify-center gap-2 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Login
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="text-4xl">🏫</div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Lincoln Elementary
              </h1>
              <p className="text-sm text-gray-600">School Portal Login</p>
            </div>
          </div>
        </div>

        {/* Role Selection */}
        <div className="mb-6">
          <p className="text-sm font-medium text-gray-700 mb-4 text-center">
            Select your role to continue
          </p>
          <div className="grid grid-cols-2 gap-3">
            {roles.map((role) => {
              const IconComponent = role.icon;
              const isSelected = formData.role === role.value;
              return (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => handleRoleSelect(role.value)}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    isSelected
                      ? `border-${role.color}-500 bg-${role.color}-50`
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <IconComponent
                      className={`h-5 w-5 ${
                        isSelected
                          ? `text-${role.color}-600`
                          : "text-gray-400"
                      }`}
                    />
                    <span
                      className={`font-medium text-sm ${
                        isSelected
                          ? `text-${role.color}-800`
                          : "text-gray-700"
                      }`}
                    >
                      {role.label.replace(" Login", "")}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{role.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-6 text-center">
            <div
              className={`inline-flex items-center justify-center w-12 h-12 bg-${selectedRole.color}-100 rounded-full mb-3`}
            >
              <selectedRole.icon
                className={`h-6 w-6 text-${selectedRole.color}-600`}
              />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              {selectedRole.label}
            </h2>
            <p className="text-gray-600 text-sm mt-1">
              {selectedRole.description}
            </p>
          </div>

          <div className="space-y-6">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder={`Enter your ${formData.role} email`}
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Error/Success Messages */}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            {success && (
              <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <p className="text-green-700 text-sm">{success}</p>
              </div>
            )}

            {/* Login Button */}
            <button
              onClick={handleLogin}
              disabled={isLoading}
              className={`w-full bg-${selectedRole.color}-600 hover:bg-${selectedRole.color}-700 disabled:bg-${selectedRole.color}-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2`}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  Signing In...
                </>
              ) : (
                `Sign In as ${selectedRole.label.replace(" Login", "")}`
              )}
            </button>

            {/* Forgot Password Link */}
            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-blue-600 hover:text-blue-800 text-sm transition-colors"
              >
                Forgot your password?
              </button>
            </div>
          </div>

          {/* Demo Credentials Helper */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-2 font-medium">
              Demo Credentials:
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="font-medium">Student:</span> student@school.edu
              </div>
              <div>
                <span className="font-medium">Parent:</span> parent@email.com
              </div>
              <div>
                <span className="font-medium">Teacher:</span> teacher@school.edu
              </div>
              <div>
                <span className="font-medium">Admin:</span> admin@school.edu
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              All passwords: [role]123 (e.g., student123)
            </p>
          </div>
        </div>

        <div className="text-center mt-6">
          <button className="text-gray-600 hover:text-gray-800 text-sm flex items-center gap-2 mx-auto transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to School Website
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
