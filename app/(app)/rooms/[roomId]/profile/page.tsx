"use client"

import { useState, useRef } from "react"
import { ArrowLeft, MoreVertical, Plus, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { ProgressMeter } from "@/components/profile/progress-meter"
import { ImageCropper } from "@/components/profile/image-cropper"
import Image from "next/image"

interface ImageData {
  url: string
  blob: Blob
}

export default function ProfileSetup() {
  const [images, setImages] = useState<ImageData[]>([])
  const [thumbnail, setThumbnail] = useState<string>("")
  const [progress, setProgress] = useState(70)
  const [cropperImage, setCropperImage] = useState<string>("")
  const [isCropperOpen, setIsCropperOpen] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return

    const file = e.target.files[0]
    const reader = new FileReader()

    reader.onload = (event) => {
      if (event.target?.result) {
        setCropperImage(event.target.result as string)
        setIsCropperOpen(true)
      }
    }

    reader.readAsDataURL(file)
  }

  const handleCroppedImage = async (croppedImage: string) => {
    try {
      const response = await fetch(croppedImage)
      const blob = await response.blob()

      if (images.length === 0) {
        setThumbnail(croppedImage)
      }

      setImages((prev) => [...prev, { url: croppedImage, blob }])
      setProgress(Math.min(100, progress + 10))
    } catch (error) {
      console.error("Error processing cropped image:", error)
    }
  }
  const removeImage = (index: number) => {
    setImages((prevImages) => prevImages.filter((_, i) => i !== index));
  };
  return (
    <div className="min-h-screen bg-[#2D1B2E] text-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <Button variant="ghost" size="icon" className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-xl font-medium">Profile</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="text-white">
              <MoreVertical className="w-6 h-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-[#2D1B2E] border-[#FF9B5C]">
            <DropdownMenuItem className="text-white focus:bg-[#FF9B5C]/20">Edit Profile</DropdownMenuItem>
            <DropdownMenuItem className="text-white focus:bg-[#FF9B5C]/20">Settings</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {/* Profile Section */}
      <div className="flex flex-col items-center mt-6 px-4">
        <Avatar className="w-24 h-24 border-2 border-[#FF9B5C]">
          <AvatarImage src={thumbnail} alt="Profile picture" />
          <AvatarFallback className="bg-gray-700">IG</AvatarFallback>
        </Avatar>
        <h2 className="mt-4 text-xl font-semibold">Ignatius</h2>
      </div>

      {/* Progress Meter */}
      <div className="mt-8 px-4">
        <ProgressMeter progress={progress} />
      </div>

      {/* Action Button */}
      <div className="px-4 mt-6">
        <Button className="w-full py-6 bg-[#FF9B5C] hover:bg-[#FF8B4C] text-white" size="lg">
          FINISH PROFILE SETUP
        </Button>
        <p className="text-center mt-2 text-sm text-gray-400">{progress}% Completed</p>

      </div>

      {/* Photo Gallery */}
      <div className="grid grid-cols-3 gap-4 px-4 mt-8">
        {images.map((image, index) => (
          <div key={index} className="aspect-[3/4] rounded-[24px] overflow-hidden border-2 border-[#FF9B5C] relative">
            <Image
              src={image.url}
              alt={`Photo ${index + 1}`}
              className="w-full h-full object-cover"
              width={300}
              height={400}
            />
            <button className="absolute top-2 right-2 bg-[#FF9B5C] rounded-full p-1 shadow-md hover:bg-gray-200" onClick={() => removeImage(index)}>
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
        {images.length < 3 && (
          <button
            onClick={() => fileInputRef.current?.click()}
            className="aspect-[3/4] rounded-[24px] bg-white/5 flex items-center justify-center  border-[#FF9B5C]/50 hover:border-[#FF9B5C] hover:bg-white/10 transition-all"
          >
            <Plus className="w-8 h-8 text-[#FF9B5C]" />
          </button>
        )}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 px-4 mt-8 mb-8">
        <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
          <CardContent className="p-4 text-center">
            <p className="text-2xl flex items-center justify-center">
              50
              <span className="ml-1 w-3 h-3 rounded-full bg-[#FF9B5C]" />
            </p>
            <p className="text-sm mt-1 text-black">You Liked</p>
          </CardContent>
        </Card>
        <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
          <CardContent className="p-4 text-center">
            <p className="text-2xl flex items-center justify-center">
              12
              <Image
                src="/icons/pinkHeart.svg"
                alt="Heart"
                width={12}
                height={12}
                className="ml-1"
              />
            </p>
            <p className="text-sm mt-1 text-black">Liked You</p>
          </CardContent>
        </Card>
        <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
          <CardContent className="p-4 text-center ">
            <p className="text-2xl  flex items-center justify-center">
              7
              <span className="ml-1 w-3 h-3 rounded-full bg-gradient-to-r from-[#FF9B5C] to-pink-500" />
            </p>
            <p className="text-sm mt-1 text-black">Matches</p>
          </CardContent>
        </Card>
      </div>

      {/* Image Cropper */}
      <ImageCropper
        image={cropperImage}
        aspect={3 / 4}
        onCropComplete={handleCroppedImage}
        isOpen={isCropperOpen}
        onClose={() => setIsCropperOpen(false)}
      />
    </div>
  )
}
