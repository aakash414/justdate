"use client"

import { useState, useRef } from "react"
import { ArrowLeft, MoreVertical, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { ProgressMeter } from "@/components/profile/progress-meter"
import Image from "next/image"

interface ImageData {
  url: string
  blob: Blob
}

export default function ProfileSetup() {
  const [images, setImages] = useState<ImageData[]>([])
  const [thumbnail, setThumbnail] = useState<string>("")
  const [progress, setProgress] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return

    const file = e.target.files[0]
    const reader = new FileReader()

    reader.onload = async (event) => {
      const img = new window.Image()
      img.crossOrigin = "anonymous"

      img.onload = async () => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        canvas.width = img.width
        canvas.height = img.height

        ctx.drawImage(img, 0, 0)

        canvas.toBlob(
          async (blob) => {
            if (!blob) return

            const imageUrl = URL.createObjectURL(blob)

            if (images.length === 0) {
              setThumbnail(imageUrl)
            }

            setImages((prev) => [...prev, { url: imageUrl, blob }])
          },
          "image/jpeg",
          0.8,
        )
      }

      img.src = event.target?.result as string
    }

    if (file) {
      const blob = new Blob([file])
      reader.readAsDataURL(blob)
    }
  }
setProgress(80);
  return (
    <div className="min-h-screen bg-[#2D1B2E] text-white">
      <canvas ref={canvasRef} className="hidden" />

      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <Button variant="ghost" size="icon" className="text-white">
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-xl font-medium">profile</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="text-white">
              <MoreVertical className="w-6 h-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Edit Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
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
        <p className="text-center mt-2 text-sm text-gray-400">{progress}% Completed</p>
      </div>

      {/* Action Button */}
      <div className="px-4 mt-6">
        <Button className="w-full py-6 bg-[#FF9B5C] hover:bg-[#FF8B4C] text-white" size="lg">
          FINISH PROFILE SETUP
        </Button>
      </div>

      {/* Photo Gallery */}
      <div className="grid grid-cols-3 gap-4 px-4 mt-8">
        {images.map((image, index) => (
          <Card key={index} className="aspect-[3/4] border-2 border-[#FF9B5C] overflow-hidden bg-transparent">
            <CardContent className="p-0 h-full">
              <Image
                src={image.url || "/placeholder.svg"}
                alt={`Photo ${index + 1}`}
                className="w-full h-full object-cover"
                width={300}
                height={450}
              />
            </CardContent>
          </Card>
        ))}
        {images.length < 3 && (
          <Button
            onClick={() => fileInputRef.current?.click()}
            variant="outline"
            className="aspect-[3/4] h-14 border-2 border-dashed border-gray-500 bg-gray-800/30"
          >
            <Plus className="w-8 h-8 text-gray-400" />
          </Button>
        )}
      </div>
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 px-4 mt-8 mb-8">
        <Card className="bg-white/10 border-0">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold flex items-center justify-center">
              50
              <span className="ml-1 w-3 h-3 rounded-full bg-[#FF9B5C]" />
            </p>
            <p className="text-sm mt-1 text-gray-300">You Liked</p>
          </CardContent>
        </Card>
        <Card className="bg-white/10 border-0">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold flex items-center justify-center">
              12
              <span className="ml-1 w-3 h-3 rounded-full bg-pink-500" />
            </p>
            <p className="text-sm mt-1 text-gray-300">Liked You</p>
          </CardContent>
        </Card>
        <Card className="bg-white/10 border-0">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold flex items-center justify-center">
              7
              <span className="ml-1 w-3 h-3 rounded-full bg-gradient-to-r from-[#FF9B5C] to-pink-500" />
            </p>
            <p className="text-sm mt-1 text-gray-300">Matches</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

