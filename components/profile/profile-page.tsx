"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Camera, MoreVertical, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ImageCropper } from "@/components/profile/image-cropper";
import Image from "next/image";
import {
  useGetCurrentUser,
  useGetCurrentUserImages,
  useUploadUserImage,
} from "@/hooks/user-hook";
import { useRouter } from "next/navigation";

export function ProfilePage() {
  const router = useRouter();
  const { data: userDetails, isLoading: isUserDetailsLoading } =
    useGetCurrentUser();
  const { data: userImages, isLoading: isUserImagesLoading } =
    useGetCurrentUserImages();
  const uploadImage = useUploadUserImage();

  const [profilePicture, setProfilePicture] = useState<string>("");
  const [isProfilePicCropping, setIsProfilePicCropping] = useState(false);
  const profilePicInputRef = useRef<HTMLInputElement>(null);

  const [images, setImages] = useState<string[]>([]);
  const [cropperImage, setCropperImage] = useState<string>("");
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentImagePosition, setCurrentImagePosition] = useState<number>(0);

  useEffect(() => {
    if (userImages) {
      setImages(userImages);
    }
  }, [userImages]);

  const handleProfilePicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      if (event.target?.result) {
        setCropperImage(event.target.result as string);
        setIsProfilePicCropping(true);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleProfilePicCropped = async (croppedImage: string) => {
    try {
      const response = await fetch(croppedImage);
      const blob = await response.blob();
      setProfilePicture(croppedImage);
      await uploadImage.mutateAsync({ file: blob, isProfile: true });
    } catch (error) {
      console.error("Error processing profile picture:", error);
    }
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    position: number,
  ) => {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      if (event.target?.result) {
        setCropperImage(event.target.result as string);
        setCurrentImagePosition(position);
        setIsCropperOpen(true);
      }
    };

    reader.readAsDataURL(file);
  };

  const handleCroppedImage = async (croppedImage: string) => {
    try {
      const response = await fetch(croppedImage);
      const blob = await response.blob();
      const position = currentImagePosition;

      // Upload the image immediately after cropping
      await uploadImage
        .mutateAsync({
          file: blob,
          imageId: position,
        })
        .then(() => {
          setImages((prev) => {
            const newImages = [...prev];
            newImages[position - 1] = croppedImage;
            return newImages;
          });
        });
      // Update the UI with the new image URL
    } catch (error) {
      console.error("Error processing cropped image:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#2D1B2E] text-white">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <Button
          variant="ghost"
          size="icon"
          className="text-white"
          onClick={() => {
            if (window.history.state?.idx > 0) {
              router.back();
            } else {
              router.push("/");
            }
          }}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-xl font-medium">Profile</h1>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="text-white">
              <MoreVertical className="w-6 h-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="bg-[#2D1B2E] border-[#FF9B5C]"
          >
            <DropdownMenuItem
              className="text-white focus:bg-[#FF9B5C]/20"
              onClick={() => router.push("/profile/edit")}
            >
              Edit Profile
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </header>

      {/* Profile Section */}
      <div className="relative mx-auto w-32 h-32 mb-6 ">
        {isUserDetailsLoading ? (
          <div className="w-full h-full bg-gray-600 rounded-full animate-pulse " />
        ) : (
          <Avatar className="w-full h-full">
            <AvatarImage src={profilePicture || userDetails?.profile || ""} />
            <AvatarFallback className="bg-gray-700 pb-14">
              {userDetails?.name?.slice(0, 2).toUpperCase()}
            </AvatarFallback>
            <div
              className="h-1/4 w-full absolute bottom-0 left-0 right-0 bg-black/40 rounded-b-[50%] flex items-center justify-center cursor-pointer overflow-hidden"
              onClick={() => profilePicInputRef.current?.click()}
            >
              <Camera className="w-3 h-3 text-white" />
            </div>
          </Avatar>
        )}

        <input
          type="file"
          ref={profilePicInputRef}
          className="hidden"
          accept="image/*"
          onChange={handleProfilePicUpload}
        />
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-3 gap-4 p-4">
        {isUserImagesLoading ? (
          <>
            {[1, 2, 3].map((position) => (
              <div
                key={position}
                className="w-full bg-gray-600 aspect-[3/4] rounded-lg animate-pulse "
              />
            ))}
          </>
        ) : (
          [1, 2, 3].map((position) => {
            const imageUrl = images[position - 1];
            return (
              <div key={position} className="relative aspect-[3/4]">
                {imageUrl ? (
                  <>
                    <Image
                      src={imageUrl}
                      alt={`Image ${position}`}
                      fill
                      className="object-cover rounded-lg"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute  text-white top-2 right-2 bg-black/50"
                      onClick={() => {
                        setCurrentImagePosition(position);
                        fileInputRef.current?.click();
                      }}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      className="w-full h-full rounded-lg bg-[#FF9B5C]/20 hover:bg-[#FF9B5C]/30"
                      onClick={() => {
                        setCurrentImagePosition(position);
                        fileInputRef.current?.click();
                      }}
                    >
                      <Plus className="w-8 h-8 text-[#FF9B5C]" />
                    </Button>
                  </>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Hidden file input for images */}
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={(e) => handleImageUpload(e, currentImagePosition)}
      />

      {/* Action Button */}
      <div className="px-4 mt-6">
        <Button
          className="w-full py-6 bg-[#FF9B5C] hover:bg-[#FF8B4C] text-white"
          size="lg"
        >
          FINISH PROFILE SETUP
        </Button>
        <p className="text-center mt-2 text-sm text-gray-400">20% Completed</p>
      </div>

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

      {/* Profile Picture Cropper */}
      <ImageCropper
        image={cropperImage}
        aspect={1}
        onCropComplete={handleProfilePicCropped}
        isOpen={isProfilePicCropping}
        onClose={() => setIsProfilePicCropping(false)}
      />

      {/* Image Cropper */}
      <ImageCropper
        image={cropperImage}
        aspect={9 / 16}
        onCropComplete={handleCroppedImage}
        isOpen={isCropperOpen}
        onClose={() => setIsCropperOpen(false)}
      />
    </div>
  );
}
