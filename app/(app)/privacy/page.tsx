"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function PrivacyPage() {
    return (
        <div className="w-full bg-pink-50">
            <motion.div
                className="flex flex-col h-full bg-pink-50 max-w-4xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
            >
                <motion.header
                    className="flex items-center px-4 py-3"
                    initial={{ y: -20 }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <div className="flex flex-1 items-center gap-3">
                        <Link href="/">
                            <Button variant="ghost" size="icon" className="p-0">
                                <ChevronLeft className="h-6 w-6" />
                            </Button>
                        </Link>
                    </div>
                    <h1 className="flex flex-1 text-xl font-medium tracking-tight text-center">
                        Privacy Policy
                    </h1>
                    <div className="flex flex-1"></div>
                </motion.header>

                <motion.div
                    className="flex-1 bg-white rounded-t-3xl p-6"
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <ScrollArea className="h-full pr-4">
                        <div className="space-y-6 text-sm text-gray-600">
                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    Privacy Policy for justdate.club
                                </h2>
                                <p className="mb-4">
                                    justdate.club (the &quot;Website&quot;) is committed to protecting the privacy of its users.
                                    This Privacy Policy outlines how we collect, use, and protect your information.
                                    By accessing or using the Website, you agree to the terms of this Privacy Policy.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    1. Information We Collect
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">1.1 Personal Information</h3>
                                    <p>
                                        When you create an account or interact with the Website, we may collect personal
                                        information such as your name, email address, and other contact details.
                                    </p>
                                    <h3 className="font-medium text-gray-900">1.2 Uploaded Content</h3>
                                    <p>
                                        Any images or content you upload to the Website will be publicly accessible.
                                        Please do not upload sensitive or private content.
                                    </p>
                                    <h3 className="font-medium text-gray-900">1.3 Automatic Information</h3>
                                    <p>
                                        We may automatically collect information about your device, browser, IP address,
                                        and usage patterns to enhance user experience and ensure website functionality.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    2. Use of Information
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">2.1 Public Images</h3>
                                    <p>
                                        All images uploaded to the Website are publicly accessible. By uploading images,
                                        you grant us the right to display and share these images publicly.
                                    </p>
                                    <h3 className="font-medium text-gray-900">2.2 Service Improvements</h3>
                                    <p>
                                        We use the collected information to improve our services, monitor website
                                        performance, and resolve technical issues.
                                    </p>
                                    <h3 className="font-medium text-gray-900">2.3 Communications</h3>
                                    <p>
                                        We may use your contact information to send you important updates, newsletters,
                                        or other communications related to the Website.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    3. Data Protection
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">3.1 Encryption</h3>
                                    <p>
                                        All chat communications on the Website are end-to-end encrypted to ensure the privacy and security of your conversations.
                                    </p>

                                    <h3 className="font-medium text-gray-900">3.2 No Guarantee</h3>
                                    <p>
                                        While we strive to protect your information, no method of electronic transmission or storage is 100% secure. Therefore, we cannot guarantee absolute security.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    4. Sharing of Information
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">4.1 Public Sharing</h3>
                                    <p>
                                        Images uploaded to the Website are accessible to the public and may be shared by anyone.
                                    </p>

                                    <h3 className="font-medium text-gray-900">4.2 Legal Compliance</h3>
                                    <p>
                                        We may disclose your information if required to do so by law or if we believe such action is necessary to comply with legal obligations.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    5. Your Rights
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">5.1 Access and Update</h3>
                                    <p>
                                        You have the right to access and update your personal information through your account settings.
                                    </p>

                                    <h3 className="font-medium text-gray-900">5.2 Deletion</h3>
                                    <p>
                                        You may request the deletion of your account and personal information by contacting us at contact@justdate.club. Please note that public images and certain non-personal data may remain accessible after account deletion.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    6. Third-Party Links
                                </h2>
                                <div className="space-y-2">
                                    <p>
                                        The Website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of such third parties. We encourage you to review their privacy policies.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900  mb-2">
                                    7. Changes to This Privacy Policy
                                </h2>
                                <div className="space-y-2">
                                    <p>
                                        We reserve the right to update or modify this Privacy Policy at any time. Changes will be effective immediately upon posting to the Website. We encourage you to review this policy periodically to stay informed.
                                    </p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    Contact Information
                                </h2>
                                <div className="space-y-4">
                                    <p>
                                        If you have any questions or concerns about this Privacy Policy,
                                        please contact us at:
                                    </p>

                                    <div className="space-y-2 ml-4">
                                        <p>
                                            <span className="font-medium">Email:</span>{" "}
                                            <a
                                                href="mailto:contact@justdate.club"
                                                className="text-purple-600 hover:text-purple-800"
                                            >
                                                contact@justdate.club
                                            </a>
                                        </p>
                                    </div>

                                    <div className="mt-8 pt-6 border-t">
                                        <p className="text-gray-600">
                                            By using justdate.club, you acknowledge that you have read,
                                            understood, and agreed to this Privacy Policy, including the
                                            public nature of uploaded images and the encryption of chat
                                            communication.
                                        </p>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </ScrollArea>
                </motion.div>
            </motion.div>
        </div >
    );
}
