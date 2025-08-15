import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { 
  Settings as SettingsIcon, 
  Bell, 
  Volume2, 
  Moon, 
  Globe, 
  Target, 
  Download,
  HelpCircle,
  LogOut,
  User,
  Shield,
  Smartphone
} from 'lucide-react';

export function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [soundEffects, setSoundEffects] = useState(true);
  const [dailyGoal, setDailyGoal] = useState([45]);

  const settingSections = [
    {
      title: 'Profile',
      icon: User,
      items: [
        {
          label: 'Edit Profile',
          description: 'Update your name and photo',
          action: () => {},
          type: 'button'
        },
        {
          label: 'Learning Language',
          description: 'English (US)',
          action: () => {},
          type: 'select',
          options: ['English (US)', 'English (UK)', 'English (AU)']
        }
      ]
    },
    {
      title: 'Study Settings',
      icon: Target,
      items: [
        {
          label: 'Daily Study Goal',
          description: `${dailyGoal[0]} minutes per day`,
          action: setDailyGoal,
          type: 'slider',
          value: dailyGoal,
          min: 15,
          max: 120,
          step: 15
        },
        {
          label: 'Difficulty Level',
          description: 'Intermediate',
          action: () => {},
          type: 'select',
          options: ['Beginner', 'Intermediate', 'Advanced']
        }
      ]
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        {
          label: 'Push Notifications',
          description: 'Get reminded to study',
          action: setNotifications,
          type: 'toggle',
          value: notifications
        },
        {
          label: 'Study Reminders',
          description: 'Daily at 7:00 PM',
          action: () => {},
          type: 'button'
        }
      ]
    },
    {
      title: 'App Preferences',
      icon: Smartphone,
      items: [
        {
          label: 'Dark Mode',
          description: 'Use dark theme',
          action: setDarkMode,
          type: 'toggle',
          value: darkMode
        },
        {
          label: 'Sound Effects',
          description: 'Play sounds for interactions',
          action: setSoundEffects,
          type: 'toggle',
          value: soundEffects
        },
        {
          label: 'Download Quality',
          description: 'High Quality',
          action: () => {},
          type: 'select',
          options: ['Low Quality', 'Medium Quality', 'High Quality']
        }
      ]
    }
  ];

  const renderSettingItem = (item: any, index: number) => {
    switch (item.type) {
      case 'toggle':
        return (
          <div key={index} className="flex items-center justify-between p-4">
            <div className="flex-1">
              <Label className="text-sm">{item.label}</Label>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </div>
            <Switch
              checked={item.value}
              onCheckedChange={item.action}
            />
          </div>
        );
        
      case 'select':
        return (
          <div key={index} className="flex items-center justify-between p-4">
            <div className="flex-1">
              <Label className="text-sm">{item.label}</Label>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </div>
            <Select>
              <SelectTrigger className="w-32">
                <SelectValue placeholder={item.description} />
              </SelectTrigger>
              <SelectContent>
                {item.options?.map((option: string) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        );
        
      case 'slider':
        return (
          <div key={index} className="p-4">
            <div className="flex items-center justify-between mb-3">
              <Label className="text-sm">{item.label}</Label>
              <span className="text-sm text-muted-foreground">{item.value[0]} min</span>
            </div>
            <Slider
              value={item.value}
              onValueChange={item.action}
              max={item.max}
              min={item.min}
              step={item.step}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>{item.min} min</span>
              <span>{item.max} min</span>
            </div>
          </div>
        );
        
      case 'button':
      default:
        return (
          <button
            key={index}
            onClick={item.action}
            className="flex items-center justify-between w-full p-4 hover:bg-muted/50 transition-colors"
          >
            <div className="flex-1 text-left">
              <Label className="text-sm">{item.label}</Label>
              <p className="text-xs text-muted-foreground">{item.description}</p>
            </div>
            <div className="text-muted-foreground">›</div>
          </button>
        );
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="mb-2">Settings</h2>
        <p className="text-muted-foreground">Customize your learning experience</p>
      </div>

      {/* User Profile Card */}
      <Card className="p-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xl">
            U
          </div>
          <div className="flex-1">
            <h3>User</h3>
            <p className="text-sm text-muted-foreground">Learning English for 2 months</p>
            <p className="text-sm text-muted-foreground">Current streak: 7 days</p>
          </div>
        </div>
      </Card>

      {/* Settings Sections */}
      {settingSections.map((section, sectionIndex) => (
        <Card key={sectionIndex}>
          <div className="p-4 border-b border-border">
            <div className="flex items-center space-x-2">
              <section.icon size={20} />
              <h3>{section.title}</h3>
            </div>
          </div>
          <div className="divide-y divide-border">
            {section.items.map((item, itemIndex) => renderSettingItem(item, itemIndex))}
          </div>
        </Card>
      ))}

      {/* Additional Options */}
      <Card>
        <div className="divide-y divide-border">
          <button className="flex items-center space-x-3 w-full p-4 hover:bg-muted/50 transition-colors">
            <Download size={20} />
            <div className="flex-1 text-left">
              <Label className="text-sm">Download for Offline</Label>
              <p className="text-xs text-muted-foreground">Study without internet connection</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 w-full p-4 hover:bg-muted/50 transition-colors">
            <HelpCircle size={20} />
            <div className="flex-1 text-left">
              <Label className="text-sm">Help & Support</Label>
              <p className="text-xs text-muted-foreground">Get help and contact support</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 w-full p-4 hover:bg-muted/50 transition-colors">
            <Shield size={20} />
            <div className="flex-1 text-left">
              <Label className="text-sm">Privacy Policy</Label>
              <p className="text-xs text-muted-foreground">Read our privacy policy</p>
            </div>
          </button>
        </div>
      </Card>

      {/* Sign Out */}
      <Button variant="outline" className="w-full text-destructive hover:text-destructive">
        <LogOut size={16} className="mr-2" />
        Sign Out
      </Button>

      {/* App Version */}
      <div className="text-center text-xs text-muted-foreground">
        English Study App v1.0.0
      </div>
    </div>
  );
}