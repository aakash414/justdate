"use client";
import { useRouter } from "next/navigation";
import { ArrowLeft, CalendarIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  useGetCurrentUserDetailsWithPreference,
  useGetTags,
  useUpdateUser,
} from "@/hooks/user-hook";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { MultiSelect } from "@/components/ui/multi-select";
import { use, useEffect } from "react";
import {
  editUserformSchema,
  editUserFormValues,
} from "@/components/profile/consts";
import { toast } from "sonner";

export default function EditProfile({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);
  const router = useRouter();
  const { data: userDetails, isLoading } =
    useGetCurrentUserDetailsWithPreference(roomId);
  const { data: tags } = useGetTags(roomId);
  const updateUser = useUpdateUser(roomId);

  const interests =
    tags?.map((tag) => ({
      value: tag.id,
      label: tag.name,
    })) || [];

  const form = useForm<editUserFormValues>({
    resolver: zodResolver(editUserformSchema),
    defaultValues: {
      name: userDetails?.name || "",
      bio: userDetails?.bio || "",
      gender: userDetails?.gender || undefined,
      preferredGender: userDetails?.preferred_gender || undefined,
      dateOfBirth: userDetails?.date_of_birth
        ? new Date(userDetails.date_of_birth)
        : undefined,
      interests: userDetails?.interests?.map((interest) => interest.id) || [],
    },
  });

  useEffect(() => {
    if (userDetails) {
      const selectedInterests =
        userDetails.interests?.map((interest) => interest.id) || [];
      form.reset({
        name: userDetails.name || "",
        bio: userDetails.bio || "",
        gender: userDetails.gender || undefined,
        preferredGender: userDetails.preferred_gender || undefined,
        dateOfBirth: userDetails.date_of_birth
          ? new Date(userDetails.date_of_birth)
          : undefined,
        interests: selectedInterests,
      });
    }
  }, [userDetails, form]);

  const onSubmit = async (data: editUserFormValues) => {
    try {
      await updateUser.mutateAsync(data).then((res) => {
        if (res) {
          toast.success("Profile updated successfully");
          router.push(`/rooms/${roomId}/profile`);
        } else {
          toast.error("Error updating profile");
        }
      });
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#2D1B2E] text-white">
      <div className="max-w-2xl mx-auto p-4">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => router.back()} className="text-white">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-semibold">Edit Details</h1>
          <div className="w-6" />
        </div>

        {isLoading && (
          <div className="space-y-6">
            <div>
              <div className="h-4 w-16 bg-gray-600 rounded animate-pulse mb-2" />
              <div className="h-10 bg-gray-600 rounded animate-pulse" />
            </div>
            <div>
              <div className="h-4 w-12 bg-gray-600 rounded animate-pulse mb-2" />
              <div className="h-24 bg-gray-600 rounded animate-pulse" />
            </div>
            <div>
              <div className="h-4 w-20 bg-gray-600 rounded animate-pulse mb-2" />
              <div className="h-10 bg-gray-600 rounded animate-pulse" />
            </div>
            <div>
              <div className="h-4 w-28 bg-gray-600 rounded animate-pulse mb-2" />
              <div className="h-10 bg-gray-600 rounded animate-pulse" />
            </div>
            <div>
              <div className="h-4 w-32 bg-gray-600 rounded animate-pulse mb-2" />
              <div className="h-10 bg-gray-600 rounded animate-pulse" />
            </div>
            <div>
              <div className="h-4 w-24 bg-gray-600 rounded animate-pulse mb-2" />
              <div className="h-10 bg-gray-600 rounded animate-pulse" />
            </div>
          </div>
        )}

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6"
            style={{
              display: isLoading ? "none" : "block",
            }}
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Bio</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Gender</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="MALE">Male</SelectItem>
                      <SelectItem value="FEMALE">Female</SelectItem>
                      {/*<SelectItem value="other">Other</SelectItem>*/}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="dateOfBirth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date of Birth</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full pl-3 text-left font-normal bg-white/10 hover:bg-white/10 border-white",
                            !field.value && "text-muted-foreground",
                          )}
                        >
                          {field.value ? (
                            <span className="text-white">
                              {format(field.value, "PPP")}
                            </span>
                          ) : (
                            <span className="text-muted-foreground">
                              Pick a date
                            </span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50 text-white" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto p-0 bg-[#2D1B2E] border border-white/10"
                      align="start"
                    >
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        defaultMonth={field.value}
                        fromYear={1924}
                        toYear={new Date().getFullYear()}
                        className="bg-[#2D1B2E] text-white"
                        captionLayout="dropdown-buttons"
                        disabled={(date) =>
                          date > new Date() || date < new Date("1924-01-01")
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="preferredGender"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred Gender</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select Preferred Gender" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="MALE">Male</SelectItem>
                      <SelectItem value="FEMALE">Female</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="interests"
              render={({ field }) => {
                const selectedInterests = field.value || [];
                return (
                  <FormItem>
                    <FormLabel>Interests</FormLabel>
                    <FormControl>
                      <MultiSelect
                        options={interests}
                        value={selectedInterests}
                        onValueChange={(values) => {
                          field.onChange(values);
                        }}
                        placeholder="Select up to 3 interests"
                        limit={3}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                );
              }}
            />

            {form.formState.isDirty && (
              <div className="flex gap-x-2 mt-6">
                <Button
                  type="button"
                  className="w-full bg-zinc-100 hover:bg-zinc-200 text-zinc-900 font-medium rounded-xl"
                  disabled={!form.formState.isDirty || updateUser.isPending}
                  onClick={() => form.reset()}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="w-full bg-orange-400 hover:bg-orange-500 text-white font-medium rounded-xl"
                  disabled={!form.formState.isDirty || updateUser.isPending}
                >
                  {updateUser.isPending ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            )}
          </form>
        </Form>
      </div>
    </div>
  );
}
