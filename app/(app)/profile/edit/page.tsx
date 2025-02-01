"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarIcon, Mail, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { type Tag, TagInput } from "emblor";

export default function EditProfile() {
  const router = useRouter();
  const [name, setName] = useState("Ignatius");
  const [date, setDate] = useState<Date>();
  const [gender, setGender] = useState("male");
  const [preferences, setPreferences] = useState("everyone");
  const [bio, setBio] = useState("");
  const [tags, setTags] = useState<Tag[]>([]);
  const [activeTagIndex, setActiveTagIndex] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    // console.log({ name, date, gender, preferences, bio, tags })
  };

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
        <div className="flex items-center justify-center space-x-2 rounded-md px-3 py-2">
          <Mail className="w-4 h-4 text-[#FF9B5C]" />
          <span className="text-gray-300">example@example.com</span>
        </div>

        {/* Details Section */}
        <div className="mt-8 ">
          <div className="flex items-center">
            <h2 className="text-lg font-semibold text-left">Details</h2>
            <div className="flex-1 h-px bg-white/20 ml-4" />
          </div>
        </div>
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
          <Label>Date of Birth</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal bg-white/10 border-0 focus-visible:ring-[#FF9B5C]",
                  !date && "text-muted-foreground",
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label>Gender</Label>
          <Select value={gender} onValueChange={setGender}>
            <SelectTrigger className="bg-white/10 border-0 focus-visible:ring-[#FF9B5C]">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Bio</Label>
          <Textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us about yourself..."
            className="bg-white/10 border-0 focus-visible:ring-[#FF9B5C]"
          />
        </div>

        {/* Preferences Section */}
        <div className="mt-8 ">
          <div className="flex items-center">
            <h2 className="text-lg font-semibold text-left">Preferences</h2>
            <div className="flex-1 h-px bg-white/20 ml-4" />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Preferences</Label>
          <Select value={preferences} onValueChange={setPreferences}>
            <SelectTrigger className="bg-white/10 border-0 focus-visible:ring-[#FF9B5C]">
              <SelectValue placeholder="Select preference" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="men">Men</SelectItem>
              <SelectItem value="women">Women</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Interests</Label>
          <TagInput
            variant="default"
            placeholder="Add your interests..."
            tags={tags}
            setTags={(newTags) => {
              setTags(newTags);
            }}
            styleClasses={{
              input:
                "bg-transparent text-white placeholder:text-gray-400 focus:outline-none",
              inlineTagsContainer:
                "flex flex-wrap gap-2 bg-white/10 p-2 rounded-md",
              tagList: {
                container: "flex flex-wrap gap-2",
                sortableList: "flex flex-wrap gap-2",
              },
              autoComplete: {
                command: "text-white",
                popoverContent:
                  "bg-gray-900 border border-gray-800 rounded-md shadow-lg",
                commandList: "p-2",
                commandGroup: "text-sm text-gray-400",
                commandItem:
                  "text-white hover:bg-[#FF9B5C]/20 rounded-sm px-2 py-1 cursor-pointer",
              },
              tag: {
                body: "bg-[#FF9B5C]/20 text-[#FF9B5C] px-2 py-1 rounded-md flex items-center gap-1 border border-[#FF9B5C]/30",
                closeButton: "hover:bg-[#FF9B5C]/30 rounded-sm p-0.5",
              },
              clearAllButton: "text-[#FF9B5C] hover:text-[#FF9B5C]/80 text-sm",
            }}
            activeTagIndex={activeTagIndex}
            setActiveTagIndex={setActiveTagIndex}
          />
        </div>

        <Button
          type="submit"
          className="w-full py-6 bg-[#FF9B5C] hover:bg-[#FF8B4C] text-white"
          size="lg"
        >
          Save Changes
        </Button>
      </form>
    </div>
  );
}
