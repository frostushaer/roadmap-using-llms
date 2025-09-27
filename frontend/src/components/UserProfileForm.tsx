import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, User, Target, Code, Settings, Plus, X, Check } from 'lucide-react';
import type { UserProfile } from '../types/index.ts';

interface UserProfileFormProps {
  onComplete: (profile: UserProfile) => void;
}

const UserProfileForm: React.FC<UserProfileFormProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({
    personalInfo: {
      name: '',
      email: '',
      currentRole: '',
      experience: ''
    },
    goals: {
      targetRole: '',
      timeline: '',
      priority: '',
      motivation: ''
    },
    skills: {
      currentSkills: [],
      preferredLanguages: [],
      interests: []
    },
    preferences: {
      learningStyle: '',
      timeCommitment: '',
      budget: '',
      format: ''
    }
  });

  // Predefined options for better UX
  const skillCategories = {
    'Frontend': ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js', 'Angular', 'TypeScript', 'Sass/SCSS', 'Tailwind CSS', 'Bootstrap'],
    'Backend': ['Node.js', 'Python', 'Java', 'C#', 'PHP', 'Ruby', 'Go', 'Rust', 'Express.js', 'Django', 'Spring Boot'],
    'Database': ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLite', 'Firebase', 'Supabase', 'GraphQL'],
    'DevOps': ['Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'CI/CD', 'Jenkins', 'Git', 'Linux', 'Nginx'],
    'Mobile': ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Xamarin', 'Ionic', 'Android Studio', 'Xcode'],
    'Data Science': ['Python', 'R', 'SQL', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'TensorFlow', 'PyTorch'],
    'Design': ['Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'UI/UX Design', 'Prototyping', 'Wireframing']
  };

  const programmingLanguages = [
    'JavaScript', 'Python', 'Java', 'TypeScript', 'C#', 'PHP', 'Ruby', 'Go', 'Rust', 'Swift', 'Kotlin', 'C++', 'C', 'R', 'Scala', 'Dart'
  ];

  const interestAreas = [
    'Web Development', 'Mobile Development', 'Data Science', 'Machine Learning', 'AI', 'DevOps', 'Cloud Computing',
    'Cybersecurity', 'Blockchain', 'Game Development', 'IoT', 'AR/VR', 'UI/UX Design', 'Product Management',
    'System Architecture', 'Microservices', 'API Development', 'Database Design', 'Testing', 'Performance Optimization'
  ];

  const targetRoles = [
    'Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'Mobile Developer', 'Data Scientist',
    'Machine Learning Engineer', 'DevOps Engineer', 'Cloud Architect', 'UI/UX Designer', 'Product Manager',
    'Software Architect', 'QA Engineer', 'Cybersecurity Specialist', 'Game Developer', 'Blockchain Developer'
  ];

  const steps = [
    {
      title: 'Personal Information',
      icon: User,
      description: 'Tell us about yourself'
    },
    {
      title: 'Goals & Objectives',
      icon: Target,
      description: 'What do you want to achieve?'
    },
    {
      title: 'Skills & Interests',
      icon: Code,
      description: 'Your current abilities and interests'
    },
    {
      title: 'Learning Preferences',
      icon: Settings,
      description: 'How do you prefer to learn?'
    }
  ];

  const updateProfile = (section: keyof UserProfile, data: any) => {
    setProfile(prev => ({
      ...prev,
      [section]: { ...prev[section], ...data }
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(profile);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleArrayItem = (section: keyof UserProfile, field: string, item: string) => {
    const currentArray = (profile[section] as any)[field] || [];
    const newArray = currentArray.includes(item)
      ? currentArray.filter((i: string) => i !== item)
      : [...currentArray, item];
    
    updateProfile(section, { [field]: newArray });
  };

  const SkillSelector = ({ category, skills }: { category: string, skills: string[] }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    
    return (
      <div className="border border-gray-200 rounded-lg p-4 mb-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-left"
        >
          <h4 className="font-medium text-gray-900">{category}</h4>
          <ChevronRight 
            size={16} 
            className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`}
          />
        </button>
        
        {isExpanded && (
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.map(skill => (
              <button
                key={skill}
                onClick={() => toggleArrayItem('skills', 'currentSkills', skill)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  profile.skills.currentSkills.includes(skill)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {skill}
                {profile.skills.currentSkills.includes(skill) && (
                  <Check size={12} className="inline ml-1" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  const MultiSelectChips = ({ 
    options, 
    selected, 
    onToggle, 
    placeholder 
  }: { 
    options: string[], 
    selected: string[], 
    onToggle: (item: string) => void,
    placeholder: string
  }) => (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {options.map(option => (
          <button
            key={option}
            onClick={() => onToggle(option)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              selected.includes(option)
                ? 'bg-blue-500 text-white shadow-md transform scale-105'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-sm'
            }`}
          >
            {option}
            {selected.includes(option) && (
              <Check size={14} className="inline ml-2" />
            )}
          </button>
        ))}
      </div>
      {selected.length > 0 && (
        <div className="bg-blue-50 rounded-lg p-3">
          <p className="text-sm text-blue-800 font-medium mb-2">Selected ({selected.length}):</p>
          <div className="flex flex-wrap gap-1">
            {selected.map(item => (
              <span
                key={item}
                className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
              >
                {item}
                <button
                  onClick={() => onToggle(item)}
                  className="ml-1 hover:bg-blue-200 rounded-full p-0.5"
                >
                  <X size={10} />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={profile.personalInfo.name}
                onChange={(e) => updateProfile('personalInfo', { name: e.target.value })}
                placeholder="Enter your full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={profile.personalInfo.email}
                onChange={(e) => updateProfile('personalInfo', { email: e.target.value })}
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Role</label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                value={profile.personalInfo.currentRole}
                onChange={(e) => updateProfile('personalInfo', { currentRole: e.target.value })}
                placeholder="e.g., Student, Junior Developer, Career Changer"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Experience Level</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'complete-beginner', label: 'Complete Beginner', desc: 'Just starting out' },
                  { value: 'some-experience', label: 'Some Experience', desc: '1-2 years' },
                  { value: 'intermediate', label: 'Intermediate', desc: '3-5 years' },
                  { value: 'experienced', label: 'Experienced', desc: '5+ years' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => updateProfile('personalInfo', { experience: option.value })}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      profile.personalInfo.experience === option.value
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{option.label}</div>
                    <div className="text-sm text-gray-600">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Target Role</label>
              <MultiSelectChips
                options={targetRoles}
                selected={profile.goals.targetRole ? [profile.goals.targetRole] : []}
                onToggle={(role) => updateProfile('goals', { targetRole: role })}
                placeholder="Select your target role"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Timeline</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '3-months', label: '3 Months', desc: 'Intensive learning' },
                  { value: '6-months', label: '6 Months', desc: 'Balanced approach' },
                  { value: '1-year', label: '1 Year', desc: 'Comprehensive path' },
                  { value: '2-years', label: '2+ Years', desc: 'Long-term journey' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => updateProfile('goals', { timeline: option.value })}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      profile.goals.timeline === option.value
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{option.label}</div>
                    <div className="text-sm text-gray-600">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Primary Focus</label>
              <div className="space-y-3">
                {[
                  { value: 'job-ready', label: 'Getting Job Ready', desc: 'Focus on employable skills' },
                  { value: 'skill-building', label: 'Building Specific Skills', desc: 'Deep dive into technologies' },
                  { value: 'career-change', label: 'Career Transition', desc: 'Switch to tech from another field' },
                  { value: 'side-projects', label: 'Personal Projects', desc: 'Build portfolio and experiment' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => updateProfile('goals', { priority: option.value })}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      profile.goals.priority === option.value
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{option.label}</div>
                    <div className="text-sm text-gray-600">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">What motivates you?</label>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24 transition-all"
                value={profile.goals.motivation}
                onChange={(e) => updateProfile('goals', { motivation: e.target.value })}
                placeholder="Share what drives you to pursue this goal..."
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Current Skills</label>
              <p className="text-sm text-gray-600 mb-4">Select the technologies and skills you already know</p>
              {Object.entries(skillCategories).map(([category, skills]) => (
                <SkillSelector key={category} category={category} skills={skills} />
              ))}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Preferred Programming Languages</label>
              <p className="text-sm text-gray-600 mb-4">Which languages do you want to focus on?</p>
              <MultiSelectChips
                options={programmingLanguages}
                selected={profile.skills.preferredLanguages}
                onToggle={(lang) => toggleArrayItem('skills', 'preferredLanguages', lang)}
                placeholder="Select programming languages"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Areas of Interest</label>
              <p className="text-sm text-gray-600 mb-4">What areas excite you the most?</p>
              <MultiSelectChips
                options={interestAreas}
                selected={profile.skills.interests}
                onToggle={(interest) => toggleArrayItem('skills', 'interests', interest)}
                placeholder="Select areas of interest"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Learning Style</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'visual', label: 'Visual Learner', desc: 'Videos, diagrams, charts', icon: '👁️' },
                  { value: 'hands-on', label: 'Hands-on', desc: 'Projects, coding practice', icon: '🛠️' },
                  { value: 'reading', label: 'Reading', desc: 'Documentation, articles', icon: '📚' },
                  { value: 'mixed', label: 'Mixed Approach', desc: 'Combination of all', icon: '🎯' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => updateProfile('preferences', { learningStyle: option.value })}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      profile.preferences.learningStyle === option.value
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="text-2xl mb-2">{option.icon}</div>
                    <div className="font-medium text-gray-900">{option.label}</div>
                    <div className="text-sm text-gray-600">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Time Commitment</label>
              <div className="space-y-3">
                {[
                  { value: '1-5-hours', label: '1-5 hours per week', desc: 'Light learning pace' },
                  { value: '5-10-hours', label: '5-10 hours per week', desc: 'Moderate commitment' },
                  { value: '10-20-hours', label: '10-20 hours per week', desc: 'Serious learning' },
                  { value: '20-plus-hours', label: '20+ hours per week', desc: 'Intensive bootcamp style' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => updateProfile('preferences', { timeCommitment: option.value })}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      profile.preferences.timeCommitment === option.value
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{option.label}</div>
                    <div className="text-sm text-gray-600">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Budget Range</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'free', label: 'Free Only', desc: 'Open source resources', icon: '🆓' },
                  { value: 'low', label: '$0 - $100', desc: 'Budget-friendly courses', icon: '💰' },
                  { value: 'medium', label: '$100 - $500', desc: 'Premium courses', icon: '💳' },
                  { value: 'high', label: '$500+', desc: 'Bootcamps, mentorship', icon: '🎓' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => updateProfile('preferences', { budget: option.value })}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      profile.preferences.budget === option.value
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="text-2xl mb-2">{option.icon}</div>
                    <div className="font-medium text-gray-900">{option.label}</div>
                    <div className="text-sm text-gray-600">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Preferred Format</label>
              <div className="space-y-3">
                {[
                  { value: 'self-paced', label: 'Self-paced Learning', desc: 'Learn at your own speed' },
                  { value: 'structured', label: 'Structured Program', desc: 'Bootcamp-style curriculum' },
                  { value: 'mentored', label: 'With Mentorship', desc: 'Guided learning with expert help' },
                  { value: 'community', label: 'Community Learning', desc: 'Learn with peers and groups' }
                ].map(option => (
                  <button
                    key={option.value}
                    onClick={() => updateProfile('preferences', { format: option.value })}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      profile.preferences.format === option.value
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{option.label}</div>
                    <div className="text-sm text-gray-600">{option.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Progress indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="flex flex-col items-center">
                    <div
                      className={`flex items-center justify-center w-12 h-12 rounded-full ${
                        index <= currentStep ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-400'
                      } transition-colors duration-200 mb-2`}
                    >
                      <Icon size={20} />
                    </div>
                    <span className={`text-xs font-medium ${
                      index <= currentStep ? 'text-blue-600' : 'text-gray-400'
                    }`}>
                      Step {index + 1}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{steps[currentStep].title}</h2>
            <p className="text-gray-600 text-lg">{steps[currentStep].description}</p>
          </div>

          <div className="max-h-96 overflow-y-auto">
            {renderStepContent()}
          </div>

          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-all ${
                currentStep === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100 hover:shadow-sm'
              }`}
            >
              <ChevronLeft size={20} className="mr-1" />
              Previous
            </button>
            <button
              onClick={handleNext}
              className="flex items-center px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              {currentStep === steps.length - 1 ? 'Generate Roadmap' : 'Next'}
              <ChevronRight size={20} className="ml-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileForm;