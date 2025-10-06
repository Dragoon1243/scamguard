'use client';

import Link from 'next/link';
import { 
  ShieldCheckIcon, 
  ExclamationTriangleIcon, 
  LightBulbIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

export default function LearnPage() {
  const scamTypes = [
    {
      title: "UPI Fraud",
      description: "Scammers trick you into sending money via UPI by posing as bank officials or creating fake payment requests.",
      warning: "Never share your UPI PIN, OTP, or CVV with anyone. Banks never ask for these details.",
      icon: "💳"
    },
    {
      title: "Phone Scams",
      description: "Fraudsters call pretending to be from banks, government agencies, or tech support asking for personal information.",
      warning: "Legitimate organizations never ask for passwords or OTPs over the phone.",
      icon: "📞"
    },
    {
      title: "Phishing",
      description: "Fake emails or messages that appear to be from trusted sources, asking you to click malicious links.",
      warning: "Always verify the sender's email address and never click suspicious links.",
      icon: "🎣"
    },
    {
      title: "Fake Investment Schemes",
      description: "Promises of high returns with little to no risk. Often involves cryptocurrency or stock market 'tips'.",
      warning: "If it sounds too good to be true, it probably is. Always research before investing.",
      icon: "📈"
    },
    {
      title: "Lottery/Prize Scams",
      description: "Claims that you've won a lottery or prize but need to pay fees or taxes to claim it.",
      warning: "You can't win a lottery you didn't enter. Never pay to receive a prize.",
      icon: "🎰"
    },
    {
      title: "Job Scams",
      description: "Fake job offers requiring upfront payment for training, equipment, or background checks.",
      warning: "Legitimate employers never ask for money from job applicants.",
      icon: "💼"
    }
  ];

  const safetyTips = [
    {
      title: "Verify Before You Trust",
      tips: [
        "Always verify the identity of the person or organization contacting you",
        "Call back using official numbers from the company's website, not the number provided by the caller",
        "Check for spelling errors and suspicious email addresses",
        "Look for official verification badges on social media profiles"
      ]
    },
    {
      title: "Protect Your Information",
      tips: [
        "Never share OTPs, PINs, CVVs, or passwords with anyone",
        "Use strong, unique passwords for different accounts",
        "Enable two-factor authentication wherever possible",
        "Be cautious about what personal information you share online"
      ]
    },
    {
      title: "Be Skeptical of Urgency",
      tips: [
        "Scammers create false urgency to pressure you into quick decisions",
        "Take time to think and verify before making any payments",
        "Don't let fear of consequences rush your judgment",
        "Consult with family or friends before making major financial decisions"
      ]
    },
    {
      title: "Secure Your Transactions",
      tips: [
        "Only use secure, verified payment methods",
        "Check for HTTPS and padlock icon on websites before entering payment details",
        "Keep your banking apps and devices updated",
        "Monitor your bank statements regularly for unauthorized transactions"
      ]
    }
  ];

  const redFlags = [
    "Requests for immediate payment or action",
    "Promises of guaranteed high returns",
    "Requests for personal or financial information",
    "Poor grammar or spelling in official communications",
    "Threats or intimidation tactics",
    "Requests to keep the conversation secret",
    "Unsolicited contact from unknown sources",
    "Payment requests via gift cards or cryptocurrency"
  ];

  const whatToDo = [
    {
      title: "If You Suspect a Scam",
      actions: [
        "Stop all communication immediately",
        "Don't click any links or download attachments",
        "Report it to ScamGuard and local authorities",
        "Block the number or email address",
        "Warn others who might be targeted"
      ]
    },
    {
      title: "If You've Been Scammed",
      actions: [
        "Contact your bank immediately to freeze accounts",
        "Report to local police and cyber crime cell",
        "File a report on ScamGuard to warn others",
        "Change all passwords and security questions",
        "Monitor your credit reports for suspicious activity",
        "Document all evidence (screenshots, messages, receipts)"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-sky-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center">
            <div className="p-2 bg-gradient-to-br from-sky-600 to-blue-600 rounded-xl mr-3">
              <LightBulbIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">Learn & Protect</h1>
          </div>
          <Link
            href="/dashboard"
            className="px-5 py-2 text-sm font-medium text-white bg-gradient-to-r from-sky-600 to-blue-600 rounded-full hover:from-sky-700 hover:to-blue-700 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
          >
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-gradient-to-br from-sky-500 to-blue-500 rounded-3xl shadow-2xl mb-6">
            <ShieldCheckIcon className="h-16 w-16 text-white" />
          </div>
          <h2 className="text-4xl font-extrabold bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Stay Safe from Scams
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn how to identify, avoid, and report scams. Knowledge is your best defense against fraud.
          </p>
        </div>

        {/* Important Notice */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-xl shadow-lg">
          <div className="flex items-start">
            <ExclamationTriangleIcon className="h-6 w-6 text-yellow-600 mr-3 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important: Verify Reports Carefully</h3>
              <p className="text-yellow-700">
                While our community works together to prevent fraud, please note that some reports may be made by individuals 
                with personal grievances or disputes. Always cross-verify information from multiple sources before making judgments. 
                Not every reported number or UPI ID is necessarily fraudulent. Use your discretion and report responsibly.
              </p>
            </div>
          </div>
        </div>

        {/* Common Scam Types */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <ExclamationTriangleIcon className="h-8 w-8 text-red-500 mr-3" />
            Common Scam Types
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scamTypes.map((scam, index) => (
              <div key={index} className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20 hover:shadow-2xl transition-all transform hover:scale-105">
                <div className="text-4xl mb-4">{scam.icon}</div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{scam.title}</h4>
                <p className="text-gray-600 mb-4">{scam.description}</p>
                <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded">
                  <p className="text-sm text-red-700 font-medium">⚠️ {scam.warning}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Safety Tips */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <LightBulbIcon className="h-8 w-8 text-yellow-500 mr-3" />
            Essential Safety Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {safetyTips.map((category, index) => (
              <div key={index} className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20">
                <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <CheckCircleIcon className="h-6 w-6 text-green-500 mr-2" />
                  {category.title}
                </h4>
                <ul className="space-y-3">
                  {category.tips.map((tip, tipIndex) => (
                    <li key={tipIndex} className="flex items-start">
                      <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Red Flags */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <XCircleIcon className="h-8 w-8 text-red-500 mr-3" />
            Red Flags to Watch For
          </h3>
          <div className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {redFlags.map((flag, index) => (
                <div key={index} className="flex items-center p-3 bg-red-50 rounded-lg">
                  <XCircleIcon className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-800">{flag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What to Do */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <InformationCircleIcon className="h-8 w-8 text-blue-500 mr-3" />
            What to Do
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whatToDo.map((section, index) => (
              <div key={index} className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20">
                <h4 className="text-xl font-bold text-gray-900 mb-4">{section.title}</h4>
                <ol className="space-y-3">
                  {section.actions.map((action, actionIndex) => (
                    <li key={actionIndex} className="flex items-start">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-500 text-white text-sm font-bold mr-3 flex-shrink-0">
                        {actionIndex + 1}
                      </span>
                      <span className="text-gray-700 pt-0.5">{action}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-sky-600 to-blue-600 rounded-3xl shadow-2xl p-8 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Help Protect Others</h3>
          <p className="text-xl mb-6 text-sky-100">
            If you encounter a scam, report it immediately to help protect the community.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/reports/new"
              className="px-8 py-4 bg-white text-sky-600 rounded-full font-semibold hover:bg-sky-50 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Report a Scam
            </Link>
            <Link
              href="/search"
              className="px-8 py-4 bg-sky-700 text-white rounded-full font-semibold hover:bg-sky-800 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              Verify a Number
            </Link>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="mt-12 bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/20">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Emergency Contacts</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-sky-600 mb-2">1930</div>
              <p className="text-gray-700">National Cyber Crime Helpline</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-sky-600 mb-2">155260</div>
              <p className="text-gray-700">Cyber Crime Helpline</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-sky-600 mb-2">100</div>
              <p className="text-gray-700">Police Emergency</p>
            </div>
          </div>
          <p className="text-center text-gray-600 mt-6">
            Report cyber crimes at: <a href="https://cybercrime.gov.in" className="text-sky-600 hover:underline font-medium">cybercrime.gov.in</a>
          </p>
        </div>
      </main>
    </div>
  );
}
