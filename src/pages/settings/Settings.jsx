import React, { useState } from 'react'
import { MainLayout } from '../../layouts/MainLayout'
import { useTheme } from '../../context/ThemeContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Label } from '../../components/ui/Label'
import { Input } from '../../components/ui/Input'
import { Moon, Sun, Mail, Lock, LogOut } from 'lucide-react'

export function Settings() {
  const { theme, toggleTheme } = useTheme()
  const [activeTab, setActiveTab] = useState("general");
  const [formData, setFormData] = useState({
    email: "admin@university.edu",
    fullName: "Administrator",
    phone: "+1 (555) 123-4567",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    window.location.href = "/login";
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-2">Manage your account and preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-4 space-y-2">
                {[
                  { id: "general", label: "General Settings", icon: "⚙️" },
                  { id: "account", label: "Account Settings", icon: "👤" },
                  { id: "theme", label: "Theme & Display", icon: "🎨" },
                  { id: "security", label: "Security", icon: "🔒" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-2 ${
                      activeTab === tab.id
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="text-sm font-medium">{tab.label}</span>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* General Settings */}
            {activeTab === "general" && (
              <Card>
                <CardHeader>
                  <CardTitle>General Settings</CardTitle>
                  <CardDescription>Configure general system preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="language">Language</Label>
                    <select
                      id="language"
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground mt-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>Urdu</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="timezone">Timezone</Label>
                    <select
                      id="timezone"
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground mt-2 focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>PKT (Pakistan Time)</option>
                      <option>UTC-5 (Eastern Time)</option>
                      <option>UTC-6 (Central Time)</option>
                      <option>UTC-7 (Mountain Time)</option>
                      <option>UTC-8 (Pacific Time)</option>
                    </select>
                  </div>
                  <Button variant="default" className="w-full sm:w-auto">
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Account Settings */}
            {activeTab === "account" && (
              <Card>
                <CardHeader>
                  <CardTitle>Account Settings</CardTitle>
                  <CardDescription>Update your account information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="mt-2"
                    />
                  </div>
                  <Button variant="default" className="w-full sm:w-auto">
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Theme Settings */}
            {activeTab === "theme" && (
              <Card>
                <CardHeader>
                  <CardTitle>Theme & Display</CardTitle>
                  <CardDescription>Customize your visual preferences</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <p className="font-medium text-foreground flex items-center gap-2">
                        {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                        {theme === 'dark' ? "Dark Mode" : "Light Mode"}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {theme === 'dark' ? "Dark mode is currently enabled" : "Light mode is currently enabled"}
                      </p>
                    </div>
                    <Button
                      variant={theme === 'dark' ? "default" : "outline"}
                      onClick={toggleTheme}
                      className="ml-4"
                    >
                      Toggle
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Security Settings */}
            {activeTab === "security" && (
              <Card>
                <CardHeader>
                  <CardTitle>Security</CardTitle>
                  <CardDescription>Manage your security and privacy</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Lock className="text-muted-foreground" size={20} />
                        <div>
                          <p className="font-medium text-foreground">Change Password</p>
                          <p className="text-sm text-muted-foreground">Update your password regularly</p>
                        </div>
                      </div>\n                      <Button variant="outline">Change</Button>
                    </div>
                  </div>\n\n                  <div className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Mail className="text-muted-foreground" size={20} />
                        <div>
                          <p className="font-medium text-foreground">Two-Factor Authentication</p>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                        </div>
                      </div>
                      <Button variant="outline">Enable</Button>
                    </div>
                  </div>\n\n                  <div className="pt-4 border-t border-border">
                    <Button
                      variant="destructive"
                      className="w-full sm:w-auto flex items-center justify-center gap-2"
                      onClick={handleLogout}
                    >
                      <LogOut size={18} />
                      Logout
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
