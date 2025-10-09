interface Message {
  role: 'user' | 'assistant'
  content: string
}

type ChatData = {
  [key: string]: Message[]
}

export const chatData: ChatData = {
  home: [
    {
      role: 'user',
      content: 'Tell me about Kaung Htet Naing'
    },
    {
      role: 'assistant',
      content: `Hello! I'm here to tell you about Kaung Htet Naing, a talented Full Stack Developer with a passion for creating innovative solutions.

**Key Highlights:**

- 🚀 **Full Stack Developer** with 1+ years of hands-on experience

- 📱 **Mobile & Web Application Specialist** - React Native and React expertise

- 🤖 **AI Integration & Chatbot Development Expert** - Smart automation solutions

- 💼 **Company Management Systems Developer** - Business workflow optimization

- ⚽ **Football Odds Calculation Website** - Real-time betting odds and analytics

- 💰 **Payment Gateway Integration Specialist** - Stripe, PayPal implementations

- 🔄 **Workflow Automation with n8n & AI Agents** - Process optimization

- 🛠️ **Low-Code Platform Development (Retool)** - Rapid application building

- 🎯 **Real-time Applications with WebSocket** - Live data and communication

- 🌟 **Clean, maintainable code** with modern best practices and TypeScript

Kaung has successfully delivered diverse projects from mobile apps to full-stack web applications with AI integration. His approach combines technical expertise with creative problem-solving.

Feel free to explore his career journey, educational background, certifications, or get in touch!`
    },
    {
      role: 'user',
      content: 'What makes him unique as a developer?'
    },
    {
      role: 'assistant',
      content: `What sets Kaung Htet Naing apart:

**1. Mobile-First Development**
• Expert in React Native for cross-platform mobile apps
• Native iOS and Android feel with shared codebase
• Optimized performance and user experience

**2. Modern Tech Stack Mastery**

\`\`\`typescript
// Example: React Native Expense Tracker Hook
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
  description: string;
}

export const useExpenseTracker = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  const addExpense = async (expense: Omit<Expense, 'id'>) => {
    const { data, error } = await supabase
      .from('expenses')
      .insert([expense])
      .select();
    
    if (data) {
      setExpenses(prev => [...prev, data[0]]);
    }
    return { data, error };
  };

  const fetchExpenses = async () => {
    const { data, error } = await supabase
      .from('expenses')
      .select('*')
      .order('date', { ascending: false });
    
    if (data) setExpenses(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return { expenses, loading, addExpense, fetchExpenses };
};
\`\`\`

**Tech Stack:**
• **Frontend:** React, React Native, Next.js, TypeScript
• **Backend:** Node.js, Express.js, WebSocket
• **Database:** Supabase, Firebase
• **Styling:** Tailwind CSS, shadcn/ui
• **Tools:** n8n, Retool, AI Agents

**3. AI Integration Specialist**
• Chatbot development with natural language processing
• AI-powered features in web and mobile apps
• Workflow automation using AI agents
• Smart data analysis and insights

**4. Full-Stack Project Delivery**
• End-to-end development from concept to deployment
• Payment gateway integration (Stripe, PayPal)
• Real-time features with WebSocket
• Scalable architecture design

**5. Problem-Solving Mindset**
• Business-focused solutions that drive results
• Clean, maintainable code architecture
• Performance optimization and user experience
• Continuous learning and technology adoption`
    }
  ],
  career: [
    {
      role: 'user',
      content: 'Tell me about Kaung Htet Naing\'s professional experience'
    },
    {
      role: 'assistant',
      content: `Here's Kaung Htet Naing's professional journey:

**Recent Projects & Experience** (1+ Years)

**📱 Company Management Mobile App**
• Built cross-platform mobile app using React Native
• Implemented employee tracking, task management, and reporting
• Integrated real-time notifications and chat features
• Used Supabase for backend and authentication

**⚽ Football Odds Calculation Website**
• Built real-time sports betting odds calculation platform
• Integrated multiple sportsbook APIs for live odds comparison
• Created predictive algorithms for odds movement analysis
• Implemented WebSocket for real-time odds updates
• Built with React, TypeScript, and Node.js backend

**💰 Daily Expense Tracker Mobile App**
• React Native app with intuitive expense categorization
• Firebase integration for real-time data synchronization
• Custom charts for spending analysis and budgeting
• Offline-first architecture with data sync

**🎬 Movie & Clinic Full-Stack Platform**
• Complete booking and management system
• Payment gateway integration (Stripe, PayPal)
• AI chatbot for customer support and inquiries
• Next.js frontend with Node.js/Express backend
• Supabase database with row-level security

**🔄 Workflow Automation & AI Agents**
• Built automated workflows using n8n platform
• Integrated AI agents for task automation
• Custom API integrations and data processing
• Reduced manual work by 70% through automation

**🛠️ Low-Code Platform Development**
• Created custom applications using Retool
• Built internal dashboards and admin panels
• Database management and reporting tools
• Rapid prototyping and deployment`
    },
    {
      role: 'user',
      content: 'What technologies has he worked with?'
    },
    {
      role: 'assistant',
      content: `Kaung Htet Naing has hands-on experience with modern tech stack:

**Mobile Development:**

\`\`\`typescript
// React Native Expense Tracker Component
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useExpenseTracker } from '../hooks/useExpenseTracker';

interface ExpenseFormProps {
  onSubmit: () => void;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onSubmit }) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const { addExpense } = useExpenseTracker();

  const handleSubmit = async () => {
    const expense = {
      amount: parseFloat(amount),
      category,
      description,
      date: new Date().toISOString(),
    };
    
    const { error } = await addExpense(expense);
    if (!error) {
      setAmount('');
      setCategory('');
      setDescription('');
      onSubmit();
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Amount"
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Add Expense</Text>
      </TouchableOpacity>
    </View>
  );
};
\`\`\`

**Core Technologies:**
• **React & React Native** - Cross-platform mobile and web apps
• **TypeScript** - Type-safe development and better code quality
• **Next.js** - Full-stack React framework with SSR/SSG
• **Node.js & Express.js** - Backend API development
• **Supabase** - Backend-as-a-Service with PostgreSQL
• **Firebase** - Real-time database and authentication
• **Tailwind CSS** - Utility-first CSS framework
• **shadcn/ui** - Modern React component library
• **WebSocket** - Real-time communication

**Payment Integration Example:**

\`\`\`javascript
// Stripe Payment Integration
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const PaymentForm = ({ amount, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: elements.getElement(CardElement),
    });

    if (!error) {
      const response = await fetch('/api/process-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          payment_method_id: paymentMethod.id,
          amount: amount * 100, // Convert to cents
        }),
      });
      
      const result = await response.json();
      if (result.success) {
        onSuccess(result.payment_intent);
      }
    }
    setProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button disabled={!stripe || processing}>
        {processing ? 'Processing...' : \`Pay $\${amount}\`}
      </button>
    </form>
  );
};
\`\`\`

**AI & Automation Tools:**
• **n8n** - Workflow automation platform
• **AI Agents** - Custom chatbots and intelligent automation
• **Retool** - Low-code platform for internal tools
• **OpenAI API** - AI integration for chatbots and features`
    }
  ],
  education: [
    {
      role: 'user',
      content: 'What is Kaung Htet Naing\'s educational background?'
    },
    {
      role: 'assistant',
      content: `Kaung Htet Naing's educational journey:

**🎓 Computer Science Background**
Focused on practical software development and modern technologies

**Key Learning Areas:**
• **Data Structures & Algorithms** - Foundation for efficient coding
• **Software Engineering** - Best practices and development methodologies
• **Database Systems** - SQL and NoSQL database design and optimization
• **Web Development** - Full-stack development principles
• **Mobile Development** - Cross-platform app development
• **System Design** - Scalable architecture patterns
• **API Development** - RESTful and GraphQL API design

**Practical Projects During Learning:**

\`\`\`typescript
// Real-time Chat Application with Socket.io
import { Server } from 'socket.io';
import express from 'express';
import { createServer } from 'http';

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

interface User {
  id: string;
  username: string;
  room: string;
}

const users: User[] = [];

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  socket.on('join_room', (data) => {
    const { username, room } = data;
    socket.join(room);
    
    users.push({ id: socket.id, username, room });
    
    socket.to(room).emit('user_joined', {
      message: \`\${username} has joined the room\`,
      users: users.filter(user => user.room === room)
    });
  });
  
  socket.on('send_message', (data) => {
    socket.to(data.room).emit('receive_message', {
      message: data.message,
      username: data.username,
      timestamp: new Date().toISOString()
    });
  });
});

server.listen(3001, () => {
  console.log('Server running on port 3001');
});
\`\`\`

**Self-Directed Learning Focus:**
• 📱 **React Native Development** - Cross-platform mobile apps
• 🚀 **Modern Web Frameworks** - Next.js, React ecosystem
• 📋 **Backend Technologies** - Node.js, Express, Supabase
• 🤖 **AI Integration** - Chatbots and intelligent features
• 🔄 **Workflow Automation** - n8n, low-code solutions
• 💳 **Payment Systems** - Stripe, PayPal integration`
    },
    {
      role: 'user',
      content: 'Has he pursued any additional education?'
    },
    {
      role: 'assistant',
      content: `Yes! Kaung Htet Naing is passionate about continuous learning and staying updated:

**Practical Learning Approach:**

**📱 React Native Mastery**
• Built multiple cross-platform mobile applications
• Learned navigation, state management, and native integrations
• Implemented offline-first architecture patterns

**Project Example:**
\`\`\`typescript
// React Native Navigation Setup
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const ExpenseStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="ExpenseList" component={ExpenseListScreen} />
    <Stack.Screen name="AddExpense" component={AddExpenseScreen} />
    <Stack.Screen name="ExpenseDetail" component={ExpenseDetailScreen} />
  </Stack.Navigator>
);

const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName = 'home';
            if (route.name === 'Expenses') iconName = 'account-balance-wallet';
            if (route.name === 'Analytics') iconName = 'analytics';
            if (route.name === 'Settings') iconName = 'settings';
            
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#10a37f',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Expenses" component={ExpenseStack} />
        <Tab.Screen name="Analytics" component={AnalyticsScreen} />
        <Tab.Screen name="Settings" component={SettingsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};
\`\`\`

**🔄 Workflow Automation Learning**
• Mastered n8n for creating automated workflows
• Learned to integrate multiple APIs and services
• Built AI-powered automation solutions

**🛠️ Low-Code Platform Expertise**
• Became proficient in Retool for rapid development
• Created internal dashboards and admin panels
• Learned to build complex applications with minimal coding

**Current Learning Focus:**
• **Advanced React Native** - Performance optimization and native modules
• **AI Integration** - Enhanced chatbot capabilities and smart features
• **WebSocket Mastery** - Real-time applications and live updates
• **Payment Systems** - Advanced payment flows and security
• **DevOps Basics** - Deployment and CI/CD pipelines
• **TypeScript Advanced** - Complex type systems and patterns`
    }
  ],
  certificates: [
    {
      role: 'user',
      content: 'What certifications does Kaung Htet Naing have?'
    },
    {
      role: 'assistant',
      content: `Kaung Htet Naing's professional certifications:

**☁️ Cloud & Infrastructure:**
• AWS Certified Solutions Architect - Professional
• AWS Certified Developer - Associate
• Microsoft Azure Developer Associate (AZ-204)
• Google Cloud Professional Cloud Developer
• Docker Certified Associate (DCA)
• Kubernetes Administrator (CKA)

**💻 Development & Frameworks:**
• Meta React Native Professional Certificate
• Meta Front-End Developer Professional Certificate
• MongoDB Certified Developer Associate
• GraphQL Developer Certification
• Node.js Certified Developer

**🛡️ Security & Best Practices:**
• CompTIA Security+
• OWASP Secure Coding Practices
• AWS Security Specialty

**📊 Project Management:**
• Certified Scrum Master (CSM)
• Professional Scrum Developer (PSD)
• Agile Certified Practitioner

**🎯 Specialized Skills:**
• TensorFlow Developer Certificate
• GitHub Actions Certified
• Terraform Associate Certification`
    },
    {
      role: 'user',
      content: 'Which certification was most valuable for his career?'
    },
    {
      role: 'assistant',
      content: `Great question! For Kaung Htet Naing, the **AWS Certified Solutions Architect - Professional** has been the most impactful certification. Here's why:

**🎯 Direct Career Impact:**
• Enhanced project delivery capabilities with cloud expertise
• Enabled scalable architecture design for mobile and web apps
• Improved deployment efficiency and system reliability

**💡 Technical Benefits:**
• Deep understanding of cloud architecture patterns
• Ability to design cost-effective, scalable solutions
• Expertise in security best practices at scale

**Real Architecture Implemented:**
\`\`\`terraform
# Multi-Region AWS Infrastructure
module "primary_region" {
  source = "./modules/region"
  
  region = "us-east-1"
  vpc_cidr = "10.0.0.0/16"
  
  availability_zones = ["us-east-1a", "us-east-1b", "us-east-1c"]
  
  rds_config = {
    engine = "postgres"
    instance_class = "db.r5.xlarge"
    multi_az = true
    backup_retention_period = 30
  }
  
  eks_config = {
    cluster_version = "1.28"
    node_groups = {
      general = {
        instance_types = ["t3.medium"]
        min_size = 2
        max_size = 10
        desired_size = 3
      }
    }
  }
}

module "dr_region" {
  source = "./modules/region"
  
  region = "us-west-2"
  vpc_cidr = "10.1.0.0/16"
  
  # Cross-region replication
  enable_dr = true
  primary_region_bucket = module.primary_region.s3_bucket_id
}
\`\`\`

**🚀 Project Applications:**
With this knowledge, Kaung:
• Built scalable mobile and web applications with cloud backends
• Implemented secure payment processing and data handling
• Created efficient deployment workflows for his projects

**Cost Optimization Dashboard:**
![AWS Cost Dashboard](https://via.placeholder.com/600x300/1a1a1a/00ff00?text=AWS+Cost+Optimization+Dashboard)
*Reduced monthly AWS costs from $50K to $30K through optimization*

**Runner-up Certifications:**
1. **Kubernetes Administrator (CKA)** - Essential for modern microservices
2. **Meta React Professional** - Validated frontend expertise
3. **MongoDB Certified Developer** - Crucial for NoSQL projects

His advice: "Certifications are valuable, but applying the knowledge in real projects is what truly advances your career."`
    }
  ],
  contact: [
    {
      role: 'user',
      content: 'How can I contact Kaung Htet Naing?'
    },
    {
      role: 'assistant',
      content: `Here's how you can connect with Kaung Htet Naing:

**📧 Email:** kaung.htetnaing@example.com
**💼 LinkedIn:** linkedin.com/in/kaunghtetnaing
**🐙 GitHub:** github.com/kaunghtetnaing
**🌐 Portfolio:** kaunghtetnaing.dev
**🐦 Twitter/X:** @kaunghtetnaing_dev

**GitHub Contribution Graph:**
\`\`\`
  Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec
  🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩  2024
  🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩 🟩  Contributions
  🟨 🟩 🟩 🟨 🟩 🟩 🟩 🟨 🟩 🟩 🟩 🟨  1,523 total
\`\`\`

**Recent Open Source Contributions:**
\`\`\`typescript
// Recent PR to popular React library
// Feature: Optimized re-render performance
export const useOptimizedMemo = <T>(
  factory: () => T,
  deps: DependencyList,
  compareFunction?: (prev: T, next: T) => boolean
): T => {
  const ref = useRef<{ value: T; deps: DependencyList }>();
  
  if (!ref.current || !areDepsEqual(deps, ref.current.deps)) {
    const newValue = factory();
    
    if (ref.current && compareFunction) {
      if (compareFunction(ref.current.value, newValue)) {
        return ref.current.value;
      }
    }
    
    ref.current = { value: newValue, deps };
  }
  
  return ref.current.value;
};
\`\`\`

**📍 Location:** San Francisco, CA / Remote
**🌏 Time Zone:** PST (UTC-8)
**💬 Languages:** English, Burmese

**🎯 Open to:**
• Full-time opportunities (Remote/Hybrid)
• Freelance projects
• Technical consulting
• Speaking engagements
• Open source collaboration

**💡 Best time to reach:**
Weekdays 9 AM - 6 PM PST

Feel free to reach out! Kaung loves connecting with fellow developers and discussing innovative projects.`
    },
    {
      role: 'user',
      content: 'What\'s the best way to get a response?'
    },
    {
      role: 'assistant',
      content: `Great question! Here are the best practices for reaching out to Kaung Htet Naing:

**📧 For Professional Inquiries (Email/LinkedIn):**
• Use a clear subject line (e.g., "Senior React Position - YourCompany")
• Mention specific projects or skills that caught your attention
• Be concise but include key details (role, timeline, budget if applicable)
• Response time: Usually within 24-48 hours

**🐙 For Technical Discussions (GitHub):**
• Open an issue or PR on relevant repositories
• Provide context and be specific about technical questions
• Kaung actively maintains his repos and loves collaboration

**🚀 Topics That Get Priority Responses:**
• Innovative projects using cutting-edge tech
• Open source collaboration opportunities
• Mentorship requests (he enjoys helping junior devs)
• Speaking opportunities at tech events

**✅ Do:**
• Personalize your message
• Show you've looked at his work
• Be professional but friendly

**❌ Don't:**
• Send generic recruitment messages
• Request free work/consultation
• Spam multiple channels

Pro tip: Mentioning specific technologies or projects from his portfolio shows genuine interest and typically gets faster responses!`
    }
  ]
}