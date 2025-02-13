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
  useGetProfileCompletionPercentage,
  useUploadUserImage,
} from "@/hooks/user-hook";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Link from "next/link";
import { useGetRoomSummary } from "@/hooks/room-hook";

export function ProfilePage({ roomId }: { roomId: string }) {
  const router = useRouter();
  const { data: userDetails, isLoading: isUserDetailsLoading } =
    useGetCurrentUser(roomId);
  const { data: userImages, isLoading: isUserImagesLoading } =
    useGetCurrentUserImages(roomId);
  const uploadImage = useUploadUserImage(roomId);
  const {
    data: profileCompletionPercentage,
    isLoading: isProfileCompletionPercentageLoading,
  } = useGetProfileCompletionPercentage(roomId);
  const { data: roomSummary, isLoading: isRoomSummaryLoading } =
    useGetRoomSummary(roomId);

  const [profilePicture, setProfilePicture] = useState<string>("");
  const [isProfilePicCropping, setIsProfilePicCropping] = useState(false);
  const profilePicInputRef = useRef<HTMLInputElement>(null);

  const [images, setImages] = useState<string[]>([]);
  const [cropperImage, setCropperImage] = useState<string>("");
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentImagePosition, setCurrentImagePosition] = useState<number>(0);

  const showIndicatorOnProfilePic =
    userDetails?.profile === null && !profilePicture;
  const showIndicatorOnImages = userImages?.length === 0 && images.length === 0;
  const showIndicatorOnDropdown = profileCompletionPercentage !== 100;

  useEffect(() => {
    if (userImages) {
      setImages(userImages);
    }
  }, [userImages]);

  const handleProfilePicUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;

    const file = e.target.files[0];
    const reader = new FileReader();

    if (file.size > 1024 * 1024 * 5) {
      toast.error("Image size should be less than 5MB");
      return;
    }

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

    if (file.size > 1024 * 1024 * 5) {
      toast.error("Image size should be less than 5MB");
      return;
    }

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
    <div className="min-h-dvh bg-[#2D1B2E] text-white ">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between p-4">
          <Button
            size="icon"
            className="text-white"
            onClick={() => {
              router.push(`/rooms/${roomId}`);
            }}
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-xl font-medium">Profile</h1>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="icon" className="text-white">
                {showIndicatorOnDropdown && (
                  <div className="absolute top-4 right-5 w-2 h-2 bg-red-500 rounded-full z-10" />
                )}
                <MoreVertical className="w-6 h-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="bg-[#2D1B2E] border-[#FF9B5C]"
            >
              <DropdownMenuItem
                className="text-white focus:bg-[#FF9B5C]/20"
                onClick={() => router.push(`/rooms/${roomId}/profile/edit`)}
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
            <Avatar className="w-full h-full ">
              <AvatarImage src={profilePicture || userDetails?.profile || ""} />
              <AvatarFallback className="bg-gray-700">
                {userDetails?.name?.slice(0, 2).toUpperCase()}
              </AvatarFallback>
              <div
                className="h-1/4 w-full absolute bottom-0 left-0 right-0 bg-black/40 rounded-b-[50%] flex items-center justify-center cursor-pointer overflow-hidden"
                onClick={() => profilePicInputRef.current?.click()}
              >
                {showIndicatorOnProfilePic && (
                  <div className="absolute top-1 right-5 w-2 h-2 bg-red-500 rounded-full z-10" />
                )}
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
                        {showIndicatorOnImages && position === 1 && (
                          <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full z-10" />
                        )}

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
        {isProfileCompletionPercentageLoading ? (
          <div className="px-4 mt-6">
            <Button
              className="w-full py-6 bg-gray-600 text-white animate-pulse"
              size="lg"
            ></Button>
          </div>
        ) : (
          <div className="px-4 mt-6">
            {profileCompletionPercentage === 100 ? (
              <>
                <Button
                  className="w-full py-6 bg-[#FF9B5C] text-white "
                  size="lg"
                  onClick={() => router.push(`/rooms/${roomId}/feed`)}
                >
                  YOU ARE READY TO GO
                </Button>
              </>
            ) : (
              <>
                <p className="text-center text-sm text-gray-400">{`${profileCompletionPercentage}% Completed`}</p>
                <Button
                  className="w-full mt-2  py-6 bg-[#FF9B5C] hover:bg-[#FF8B4C] text-white "
                  size="lg"
                  onClick={() => router.push(`/rooms/${roomId}/profile/edit`)}
                >
                  EDIT PROFILE
                </Button>
              </>
            )}
          </div>
        )}

        {/* Stats */}
        {isRoomSummaryLoading ? (
          <div className="grid grid-cols-3 gap-4 px-4 mt-8 mb-8">
            {[...Array(3)].map((_, index) => (
              <Card
                key={index}
                className="bg-[#F7EAEE] border-0 rounded-2xl animate-pulse"
              >
                <CardContent className="p-4 text-center">
                  <div className="h-6 w-12 bg-gray-300 rounded mx-auto" />
                  <div className="h-4 w-20 bg-gray-300 rounded mt-2 mx-auto" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4 px-4 mt-8 mb-8">
            <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
              <CardContent className="p-4 text-center">
                <p className="text-2xl flex items-center justify-center">
                  {roomSummary?.likes}
                  <span className="ml-1 w-3 h-3 rounded-full bg-[#FF9B5C]" />
                </p>
                <p className="text-sm mt-1 text-black">You Liked</p>
              </CardContent>
            </Card>
            <Card className="bg-[#F7EAEE] border-0 rounded-2xl">
              <CardContent className="p-4 text-center">
                <p className="text-2xl flex items-center justify-center">
                  {roomSummary?.liked}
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
            <Card
              className="bg-[#F7EAEE] border-0 rounded-2xl"
              onClick={() => router.push(`/rooms/${roomId}/messages`)}
            >
              <CardContent className="p-4 text-center ">
                <p className="text-2xl  flex items-center justify-center">
                  {roomSummary?.matched}
                  <span className="ml-1 w-3 h-3 rounded-full bg-gradient-to-r from-[#FF9B5C] to-pink-500" />
                </p>
                <p className="text-sm mt-1 text-black">Matches</p>
              </CardContent>
            </Card>
          </div>
        )}
        <div className="text-center text-xs text-gray-400 mb-8 px-4">
          By using JustDate, you agree to our{" "}
          <Link href="/terms" className="text-purple-500 hover:text-purple-700 underline">
            Terms & Conditions
          </Link>
          {" "}and{" "}
          <Link href="/privacy" className="text-purple-500 hover:text-purple-700 underline">
            Privacy Policy
          </Link>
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
    </div>
  );
}
