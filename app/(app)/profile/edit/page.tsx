"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

export default function EditProfile() {
  const router = useRouter()
  const [name, setName] = useState("Ignatius")
  const [dob, setDob] = useState("1990-01-01")
  const [gender, setGender] = useState("male")
  const [preferences, setPreferences] = useState("everyone")
  const [tags, setTags] = useState("hiking, photography, travel")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log({ name, dob, gender, preferences, tags })
  }

  return (
    <div className="min-h-screen bg-[#2D1B2E] text-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-xl font-medium">Edit Profile</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="text-white">
              <MoreVertical className="w-6 h-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>View Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {/* Profile Picture */}
      <div className="flex flex-col items-center mt-6 px-4">
        <Avatar className="w-24 h-24 border-2 border-[#FF9B5C]">
          <AvatarImage src="/placeholder.svg" alt="Profile picture" />
          <AvatarFallback className="bg-gray-700">IG</AvatarFallback>
        </Avatar>
        <Button variant="link" className="mt-2 text-[#FF9B5C]">
          Change Profile Picture
        </Button>
      </div>

      {/* Edit Form */}
      <form onSubmit={handleSubmit} className="mt-8 px-4 space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-white/10 border-0 focus-visible:ring-[#FF9B5C]"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="dob">Date of Birth</Label>
          <Input
            id="dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="bg-white/10 border-0 focus-visible:ring-[#FF9B5C]"
          />
        </div>

        <div className="space-y-2">
          <Label>Gender</Label>
          <RadioGroup value={gender} onValueChange={setGender} className="flex space-x-4">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="male" id="male" className="border-[#FF9B5C] text-[#FF9B5C]" />
              <Label htmlFor="male">Male</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="female" id="female" className="border-[#FF9B5C] text-[#FF9B5C]" />
              <Label htmlFor="female">Female</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="other" id="other" className="border-[#FF9B5C] text-[#FF9B5C]" />
              <Label htmlFor="other">Other</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferences">Preferences</Label>
          <Select value={preferences} onValueChange={setPreferences}>
            <SelectTrigger className="bg-white/10 border-0 focus:ring-[#FF9B5C]">
              <SelectValue placeholder="Select your preference" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="everyone">Everyone</SelectItem>
              <SelectItem value="men">Men</SelectItem>
              <SelectItem value="women">Women</SelectItem>
              <SelectItem value="nonbinary">Non-binary</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="tags">Tags (comma-separated)</Label>
          <Textarea
            id="tags"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="bg-white/10 border-0 focus-visible:ring-[#FF9B5C]"
            placeholder="e.g., hiking, photography, travel"
          />
        </div>

        <Button type="submit" className="w-full py-6 bg-[#FF9B5C] hover:bg-[#FF8B4C] text-white" size="lg">
          Save Changes
        </Button>
      </form>
    </div>
  )
}
