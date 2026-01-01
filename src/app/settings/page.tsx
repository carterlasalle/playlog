"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { Container } from "@/components/layout/container"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ServiceConnectionCard } from "@/components/connections/service-connection-card"
import { useToast } from "@/hooks/use-toast"
import { getInitials } from "@/lib/utils"
import {
  User,
  Link2,
  Bell,
  Shield,
  Palette,
  Save,
  Camera,
  Loader2,
} from "lucide-react"
import type { Provider } from "@/types"

export default function SettingsPage() {
  const { profile, signOut } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    username: profile?.username || "",
    display_name: profile?.display_name || "",
    bio: profile?.bio || "",
  })
  const [privacySettings, setPrivacySettings] = useState({
    is_private: profile?.is_private || false,
    show_achievements: true,
    show_playtime: true,
  })
  const [notificationSettings, setNotificationSettings] = useState({
    new_follower: true,
    review_like: true,
    review_comment: true,
    list_like: true,
    list_comment: true,
    achievement_milestone: true,
    email_digest: false,
  })

  const handleSaveProfile = async () => {
    setIsLoading(true)
    try {
      // In production, save to Supabase
      await new Promise((resolve) => setTimeout(resolve, 1000))
      toast({
        title: "Profile updated",
        description: "Your changes have been saved.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    router.push("/")
  }

  const providers: Provider[] = ["steam", "xbox", "psn", "epic", "gog", "nintendo", "battlenet"]

  return (
    <div className="min-h-screen py-8">
      <Container size="md">
        <h1 className="text-3xl font-bold text-white mb-8">Settings</h1>

        <Tabs defaultValue="profile">
          <TabsList className="mb-8">
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="connections" className="gap-2">
              <Link2 className="w-4 h-4" />
              Connections
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="w-4 h-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="privacy" className="gap-2">
              <Shield className="w-4 h-4" />
              Privacy
            </TabsTrigger>
          </TabsList>

          {/* Profile Settings */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profile</CardTitle>
                <CardDescription>
                  Manage your public profile information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <Avatar className="w-20 h-20">
                    <AvatarImage src={profile?.avatar_url || undefined} />
                    <AvatarFallback className="text-xl">
                      {getInitials(profile?.display_name || profile?.username || "U")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline" size="sm">
                      <Camera className="w-4 h-4 mr-2" />
                      Change Avatar
                    </Button>
                    <p className="text-xs text-zinc-500 mt-2">
                      JPG, PNG or GIF. Max 2MB.
                    </p>
                  </div>
                </div>

                {/* Username */}
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    value={formData.username}
                    onChange={(e) =>
                      setFormData({ ...formData, username: e.target.value })
                    }
                    placeholder="username"
                  />
                  <p className="text-xs text-zinc-500">
                    playlog.app/@{formData.username || "username"}
                  </p>
                </div>

                {/* Display Name */}
                <div className="space-y-2">
                  <Label htmlFor="display_name">Display Name</Label>
                  <Input
                    id="display_name"
                    value={formData.display_name}
                    onChange={(e) =>
                      setFormData({ ...formData, display_name: e.target.value })
                    }
                    placeholder="Your Name"
                  />
                </div>

                {/* Bio */}
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) =>
                      setFormData({ ...formData, bio: e.target.value })
                    }
                    placeholder="Tell us about yourself and your gaming interests..."
                    className="min-h-[100px]"
                  />
                  <p className="text-xs text-zinc-500">
                    {formData.bio.length}/300 characters
                  </p>
                </div>

                <Button onClick={handleSaveProfile} disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  Save Changes
                </Button>
              </CardContent>
            </Card>

            {/* Danger Zone */}
            <Card className="mt-6 border-red-900/50">
              <CardHeader>
                <CardTitle className="text-red-400">Danger Zone</CardTitle>
                <CardDescription>
                  Irreversible and destructive actions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">Sign Out</p>
                    <p className="text-sm text-zinc-500">
                      Sign out of your account on this device
                    </p>
                  </div>
                  <Button variant="outline" onClick={handleSignOut}>
                    Sign Out
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white">Delete Account</p>
                    <p className="text-sm text-zinc-500">
                      Permanently delete your account and all data
                    </p>
                  </div>
                  <Button variant="destructive">Delete Account</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Connections */}
          <TabsContent value="connections">
            <Card>
              <CardHeader>
                <CardTitle>Service Connections</CardTitle>
                <CardDescription>
                  Connect your gaming accounts to sync libraries and achievements
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {providers.map((provider) => (
                  <ServiceConnectionCard
                    key={provider}
                    provider={provider}
                    connection={null}
                    onConnect={() => console.log("Connect", provider)}
                    onDisconnect={() => console.log("Disconnect", provider)}
                    onSync={() => console.log("Sync", provider)}
                  />
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Choose what notifications you want to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-white">Activity</h3>
                  {[
                    {
                      key: "new_follower",
                      label: "New follower",
                      description: "When someone starts following you",
                    },
                    {
                      key: "review_like",
                      label: "Review likes",
                      description: "When someone likes your review",
                    },
                    {
                      key: "review_comment",
                      label: "Review comments",
                      description: "When someone comments on your review",
                    },
                    {
                      key: "list_like",
                      label: "List likes",
                      description: "When someone likes your list",
                    },
                    {
                      key: "list_comment",
                      label: "List comments",
                      description: "When someone comments on your list",
                    },
                    {
                      key: "achievement_milestone",
                      label: "Achievement milestones",
                      description: "When you reach a new achievement milestone",
                    },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between py-2"
                    >
                      <div>
                        <p className="font-medium text-white">{item.label}</p>
                        <p className="text-sm text-zinc-500">{item.description}</p>
                      </div>
                      <Switch
                        checked={
                          notificationSettings[
                            item.key as keyof typeof notificationSettings
                          ]
                        }
                        onCheckedChange={(checked) =>
                          setNotificationSettings({
                            ...notificationSettings,
                            [item.key]: checked,
                          })
                        }
                      />
                    </div>
                  ))}
                </div>

                <div className="border-t border-zinc-800 pt-6">
                  <div className="flex items-center justify-between py-2">
                    <div>
                      <p className="font-medium text-white">Email Digest</p>
                      <p className="text-sm text-zinc-500">
                        Receive a weekly summary of your activity
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.email_digest}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({
                          ...notificationSettings,
                          email_digest: checked,
                        })
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy */}
          <TabsContent value="privacy">
            <Card>
              <CardHeader>
                <CardTitle>Privacy Settings</CardTitle>
                <CardDescription>
                  Control who can see your profile and activity
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-white">Private Profile</p>
                    <p className="text-sm text-zinc-500">
                      Only approved followers can see your activity
                    </p>
                  </div>
                  <Switch
                    checked={privacySettings.is_private}
                    onCheckedChange={(checked) =>
                      setPrivacySettings({ ...privacySettings, is_private: checked })
                    }
                  />
                </div>

                <div className="border-t border-zinc-800 pt-6">
                  <h3 className="text-sm font-medium text-white mb-4">
                    What others can see
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-2">
                      <div>
                        <p className="font-medium text-white">Show Achievements</p>
                        <p className="text-sm text-zinc-500">
                          Display your achievement progress on your profile
                        </p>
                      </div>
                      <Switch
                        checked={privacySettings.show_achievements}
                        onCheckedChange={(checked) =>
                          setPrivacySettings({
                            ...privacySettings,
                            show_achievements: checked,
                          })
                        }
                      />
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <div>
                        <p className="font-medium text-white">Show Playtime</p>
                        <p className="text-sm text-zinc-500">
                          Display your playtime statistics on your profile
                        </p>
                      </div>
                      <Switch
                        checked={privacySettings.show_playtime}
                        onCheckedChange={(checked) =>
                          setPrivacySettings({
                            ...privacySettings,
                            show_playtime: checked,
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </Container>
    </div>
  )
}
