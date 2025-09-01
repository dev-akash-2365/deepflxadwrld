export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  link?: string;
  results?: string[];
  testimonial?: {
    quote: string;
    author: string;
    company?: string;
  };
}

const projects: Project[] = [
  // Meta Ads Projects
  {
    id: 1,
    title: "Akash",
    category: "Meta Ads",
    description: "Increased online sales by 150% through strategic Instagram and Facebook ad campaigns targeting specific customer segments.",
    image: "/images/portfolio/fashion-meta-ads.jpg",
    technologies: ["Instagram Ads", "Facebook Ads", "Conversion Tracking", "Audience Targeting"],
    results: [
      "150% increase in online sales",
      "3.2x return on ad spend (ROAS)",
      "45% decrease in cost per acquisition",
      "60% increase in Instagram followers"
    ],
    testimonial: {
      quote: "The Meta ads strategy transformed our online presence and directly led to a dramatic increase in sales.",
      author: "Priya Sharma",
      company: "FashionHub"
    }
  },
  {
    id: 2,
    title: "SaaS App User Acquisition",
    category: "Meta Ads",
    description: "Developed a targeted Facebook and Instagram ads strategy for a SaaS startup that reduced CAC by 35% while scaling.",
    image: "/images/portfolio/saas-meta-ads.jpg",
    technologies: ["Facebook Pixel", "Lookalike Audiences", "A/B Testing", "Retargeting"],
    results: [
      "35% reduction in customer acquisition cost",
      "10,000+ new users in 3 months",
      "28% conversion rate from trial to paid"
    ]
  },
  
  // Google Ads Projects
  {
    id: 3,
    title: "E-commerce Search Campaign",
    category: "Google Ads",
    description: "Implemented strategic Google Search and Shopping campaigns for an electronics retailer that resulted in significant revenue growth.",
    image: "/images/portfolio/ecommerce-google-ads.jpg",
    technologies: ["Google Search", "Google Shopping", "Remarketing", "Conversion Tracking"],
    results: [
      "425% ROI on ad spend",
      "47% increase in conversion rate",
      "$380,000 in additional revenue in 6 months"
    ],
    testimonial: {
      quote: "The Google Ads strategy completely transformed our business. We're seeing consistent growth month over month.",
      author: "Michael Chen",
      company: "ElectroMart"
    }
  },
  {
    id: 4,
    title: "Local Services Campaign",
    category: "Google Ads",
    description: "Helped a local home services business dominate their market with targeted Local Services Ads and Search campaigns.",
    image: "/images/portfolio/local-google-ads.jpg",
    technologies: ["Local Service Ads", "Google Business Profile", "Call Extensions", "Location Targeting"],
    results: [
      "320% increase in qualified leads",
      "75% decrease in cost per lead",
      "Top position for all major service keywords"
    ]
  },
  
  // Graphic Designing Projects
  {
    id: 5,
    title: "Brand Identity System",
    category: "Graphic Designing",
    description: "Created a comprehensive brand identity system for a premium coffee chain including logo, packaging, and store design elements.",
    image: "/images/portfolio/coffee-branding.jpg",
    technologies: ["Logo Design", "Brand Guidelines", "Packaging Design", "Environmental Graphics"],
    results: [
      "65% increase in brand recognition",
      "42% improvement in customer perception (survey results)",
      "Featured in top design publications"
    ],
    testimonial: {
      quote: "The rebranding completely transformed how our customers perceive us. We've seen immediate positive feedback and measurable business results.",
      author: "Anita Patel",
      company: "BrewCulture"
    }
  },
  {
    id: 6,
    title: "Marketing Campaign Assets",
    category: "Graphic Designing",
    description: "Designed a cohesive set of marketing materials for a nationwide product launch including digital ads, print materials, and OOH.",
    image: "/images/portfolio/campaign-design.jpg",
    technologies: ["Digital Ad Design", "Print Design", "Billboard Design", "Social Media Graphics"],
    results: [
      "3.8% CTR on digital ads (industry average: 0.9%)",
      "76% recall rate in post-campaign survey",
      "Featured in Advertising Annual awards"
    ]
  },
  
  // Power BI Dashboard Projects
  {
    id: 7,
    title: "Sales Analytics Dashboard",
    category: "Power BI Dashboard",
    description: "Created an interactive Power BI dashboard for a retail chain that centralized data from multiple sources and enabled data-driven decisions.",
    image: "/images/portfolio/sales-dashboard.jpg",
    technologies: ["Power BI", "DAX", "SQL Integration", "Custom Visualizations"],
    results: [
      "Identified $1.2M in revenue opportunities",
      "Reduced reporting time from 3 days to real-time",
      "Enabled predictive inventory optimization"
    ],
    testimonial: {
      quote: "This dashboard changed how we make decisions. We now have instant visibility into our business performance across all locations.",
      author: "Sarah Johnson",
      company: "RetailPlus"
    }
  },
  {
    id: 8,
    title: "Marketing Performance Tracker",
    category: "Power BI Dashboard",
    description: "Developed a comprehensive marketing analytics dashboard integrating data from multiple platforms to visualize campaign performance.",
    image: "/images/portfolio/marketing-dashboard.jpg",
    technologies: ["Power BI", "API Integrations", "Google Analytics", "Meta Ads", "Google Ads"],
    results: [
      "Unified reporting across 8 marketing channels",
      "25% improvement in campaign optimization",
      "Reduced decision-making time by 65%"
    ]
  },
  
  // AI Automation Projects
  {
    id: 9,
    title: "Customer Service AI Chatbot",
    category: "AI Automation",
    description: "Implemented an AI-powered customer service chatbot for an e-commerce company that handles inquiries 24/7.",
    image: "/images/portfolio/ai-chatbot.jpg",
    technologies: ["Natural Language Processing", "Machine Learning", "API Integrations", "Sentiment Analysis"],
    results: [
      "Resolved 78% of customer inquiries without human intervention",
      "$240,000 annual savings in customer service costs",
      "Customer satisfaction score increased by 18%"
    ],
    testimonial: {
      quote: "The AI chatbot has been transformative for our customer service operations. It handles most routine inquiries flawlessly, allowing our team to focus on complex issues.",
      author: "David Lee",
      company: "ShopSmart"
    }
  },
  {
    id: 10,
    title: "Marketing Workflow Automation",
    category: "AI Automation",
    description: "Created an AI-powered workflow system that automates campaign management, reporting, and optimization for a digital agency.",
    image: "/images/portfolio/workflow-automation.jpg",
    technologies: ["Machine Learning", "Automated Reporting", "Predictive Analytics", "API Integrations"],
    results: [
      "Reduced campaign management time by 70%",
      "Automated reporting saved 25 hours per week",
      "15% improvement in campaign performance through AI optimization"
    ]
  },
  
  // Content Creation Projects
  {
    id: 11,
    title: "B2B Content Strategy",
    category: "Content Creation",
    description: "Developed and executed a comprehensive content strategy for a B2B SaaS company that dramatically increased lead generation.",
    image: "/images/portfolio/b2b-content.jpg",
    technologies: ["Content Strategy", "Whitepaper Development", "Blog Articles", "Case Studies"],
    results: [
      "127 qualified leads generated in first quarter",
      "18 new enterprise clients acquired",
      "32% increase in average deal size"
    ],
    testimonial: {
      quote: "DeepFlx's approach to B2B content marketing completely changed our lead generation process. The quality of leads we're getting now is remarkable.",
      author: "Rajesh Kumar",
      company: "TechSolutions Inc."
    }
  },
  {
    id: 12,
    title: "Lifestyle Brand Content",
    category: "Content Creation",
    description: "Created engaging, on-brand content for a lifestyle company's social media channels, blog, and email marketing.",
    image: "/images/portfolio/lifestyle-content.jpg",
    technologies: ["Social Media Content", "Blog Writing", "Email Newsletters", "Content Calendar"],
    results: [
      "215% increase in social media engagement",
      "68% growth in email open rates",
      "42% increase in website traffic from content"
    ]
  },
  
  // Pro Video Editing Projects
  {
    id: 13,
    title: "Product Launch Video Campaign",
    category: "Pro Video Editing",
    description: "Produced and edited a series of high-impact product videos for a tech company's major launch, optimized for multiple platforms.",
    image: "/images/portfolio/product-videos.jpg",
    technologies: ["4K Video Production", "Motion Graphics", "Sound Design", "Multi-platform Optimization"],
    results: [
      "3.2M views across platforms",
      "28% click-through rate to product page",
      "Featured on Product Hunt's homepage"
    ],
    testimonial: {
      quote: "The video quality exceeded our expectations and played a significant role in making our product launch a success.",
      author: "Jennifer Wong",
      company: "TechInnovate"
    }
  },
  {
    id: 14,
    title: "TikTok & Reels Campaign",
    category: "Pro Video Editing",
    description: "Created a viral short-form video campaign for a fashion brand across TikTok and Instagram Reels.",
    image: "/images/portfolio/tiktok-campaign.jpg",
    technologies: ["Short-form Video", "TikTok", "Instagram Reels", "Trend Optimization"],
    results: [
      "One video reached 5.8M views",
      "300% increase in follower growth",
      "28% engagement rate (industry average: 4.3%)"
    ]
  },
  
  // SEO & Performance Optimization Projects
  {
    id: 15,
    title: "E-commerce SEO Overhaul",
    category: "SEO & Performance Optimization",
    description: "Completely restructured an e-commerce site's SEO strategy, including technical SEO, content optimization, and link building.",
    image: "/images/portfolio/ecommerce-seo.jpg",
    technologies: ["Technical SEO", "Content Optimization", "Link Building", "Schema Markup"],
    results: [
      "189% increase in organic traffic",
      "#1 ranking for 70+ high-value keywords",
      "156% increase in organic revenue"
    ],
    testimonial: {
      quote: "Our organic traffic and revenue have completely transformed. The SEO strategy has given us a sustainable growth channel that wasn't performing before.",
      author: "Thomas Rodriguez",
      company: "StyleOutlet"
    }
  },
  {
    id: 16,
    title: "Local Business SEO",
    category: "SEO & Performance Optimization",
    description: "Helped a local medical practice dominate their local search results and significantly increase patient bookings.",
    image: "/images/portfolio/local-seo.jpg",
    technologies: ["Local SEO", "Google Business Profile", "Citation Building", "Review Management"],
    results: [
      "85% increase in website traffic",
      "#1 ranking for 'doctors in [city]'",
      "230% more online appointments"
    ]
  }
];

export default projects;
