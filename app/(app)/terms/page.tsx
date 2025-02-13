"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function TermsPage() {
    return (
        <div className="w-full bg-pink-50">
            <motion.div
                className="flex flex-col h-full bg-pink-50 max-w-4xl mx-auto "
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
                        Terms & Conditions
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
                                    Welcome to justdate.club
                                </h2>
                                <p className="mb-4">
                                    These Terms and Conditions govern your use of our website, features, and services.
                                    By accessing or using the Service, you agree to be bound by these Terms.
                                </p>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    1. Acceptance of Terms
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">1.1 Agreement</h3>
                                    <p>
                                        By using the Service, you acknowledge that you have read, understood,
                                        and agree to be bound by these Terms, our Privacy Policy, and any other
                                        policies or guidelines referenced herein.
                                    </p>
                                    <h3 className="font-medium text-gray-900">1.2 Updates to Terms:</h3>
                                    <p>We reserve the right to modify, update, or replace these Terms at any time. Your continued use of the Service after any such changes constitutes your acceptance of the updated Terms. We encourage you to review these Terms periodically for any updates.</p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    2. Description of Service
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">2.1 Platform Overview</h3>
                                    <p>
                                        Justdate.club is an online platform that allows users to participate
                                        in virtual &quot;rooms&quot; created by organizers. In these rooms, invited
                                        participants can upload images, update personal biographies, and
                                        potentially match with one another based on their profiles.
                                    </p>
                                    <h3 className="font-medium text-gray-900">2.2 Organizer Functionality:</h3>
                                    <p>Organizers are responsible for creating rooms, inviting participants, and managing the room activities. An organizer may terminate a room at any time, upon which all active chat data associated with that room will be permanently deleted.</p>
                                    <h3 className="font-medium text-gray-900">2.3 User Functionality:</h3>
                                    <p>Users may create and maintain profiles by uploading images and updating their bios. Your profile information is used to facilitate potential matches with other participants. Once a match is confirmed, users will gain access to a chat feature available only to the matched pair.</p>
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    3. Eligibility
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">3.1 Age Requirement</h3>
                                    <p>
                                        You must be at least 18 years old (or the minimum legal age required
                                        in your jurisdiction) to use the Service.
                                    </p>
                                    <h3 className="font-medium text-gray-900">3.2 Account Registration:</h3>
                                    <p>In order to access certain features of the Service, you may be required to register for an account. You agree to provide accurate, current, and complete information during registration and update such information to keep it accurate.</p>
                                    <h3 className="font-medium text-gray-900">3.3 User Responsibility:</h3>
                                    <p>You are responsible for safeguarding your account credentials. You agree to notify us immediately of any unauthorized use of your account or any other breach of security.</p>

                                </div>
                            </section>

                            {/* Continue with other sections following the same pattern */}
                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    4. User Conduct and Obligations
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">4.1 Profile Content:</h3>
                                    <p>You agree that any information, images, or other content that you upload or provide in your profile is accurate, lawful, and does not infringe upon the rights of any third party.</p>
                                    <h3 className="font-medium text-gray-900">4.2 Appropriate Behavior:</h3>
                                    <p>You agree to use the Service only for lawful purposes and in a manner that does not infringe upon the rights of, restrict, or inhibit anyone else&apos;s use and enjoyment of the Service. Prohibited behavior includes, but is not limited to, harassment, hate speech, or any cond</p>uct that may be harmful to other users.
                                    <h3 className="font-medium text-gray-900">4.3 Organizers&apos; Responsibilities:</h3>
                                    <p>If you act as an organizer, you agree to use the Service in a responsible manner, ensuring that the rooms you create comply with these Terms and applicable laws. You acknowledge that you are solely responsible for managing your room, including the timely deletion of chat data when the room ends.</p>

                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    Privacy and Data Protection
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">5.1 User Data:</h3>
                                    <p>We collect and use your data in accordance with our Privacy Policy, which outlines how we handle your personal information.</p>
                                    <h3 className="font-medium text-gray-900">5.2 Data Deletion:</h3>
                                    <p>
                                        Chats and other session-related data are transient. In particular, once an organizer ends a room, all chat data associated with that room will be permanently deleted from our servers. We are not responsible for any loss of data once a room has ended.
                                    </p>
                                    <h3 className="font-medium text-gray-900">5.3 Third-Party Links:</h3>
                                    <p>Our Service may contain links to third-party websites or services that are not owned or controlled by us. We assume no responsibility for the content, privacy policies, or practices of any third-party websites or services.</p>


                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    6. Intellectual Property Rights
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">6.1 Ownership:</h3>
                                    <p>All content, trademarks, logos, and other intellectual property displayed on the Service are the property of justdate.club or its licensors. You agree not to reproduce, duplicate, copy, sell, or exploit any portion of the Service without our express written consent.</p>
                                    <h3 className="font-medium text-gray-900">6.2 User-Generated Content:</h3>
                                    <p>By uploading images, bios, or any other content to the Service, you grant us a non-exclusive, worldwide, royalty-free license to use, modify, reproduce, and display such content solely for the purpose of operating and promoting the Service. You represent that you have the necessary rights to grant this license.</p>
                                </div>
                            </section>
                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    7. Termination and Suspension
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">7.1 Termination by You:</h3>
                                    <p>You may terminate your account at any time by following the procedures provided on the Service. Termination of your account does not relieve you of any obligations incurred prior to termination.
                                    </p>
                                    <h3 className="font-medium text-gray-900">7.2 Termination by Us:</h3>
                                    <p>We reserve the right, in our sole discretion, to suspend or terminate your access to the Service immediately, without notice, for conduct that we believe violates these Terms or is otherwise harmful to other users or the Service.
                                    </p>
                                    <h3 className="font-medium text-gray-900">7.3 Effect of Termination:</h3>
                                    <p>Upon termination of your account or a room session by an organizer, all associated chat data and temporary session information will be permanently deleted.</p>

                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    8. Disclaimers and Limitation of Liability
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">8.1 No Warranty:</h3>
                                    <p>The Service is provided on an &quot;as-is&quot; and &quot;as available&quot; basis. We disclaim all warranties of any kind, whether express or implied, including, but not limited to, the implied warranties of merchantability, fitness for a particular purpose, and non-infringement.
                                    </p>
                                    <h3 className="font-medium text-gray-900">8.2 Limitation of Liability:</h3>
                                    <p>To the fullest extent permitted by applicable law, in no event shall justdate.club or its affiliates, partners, officers, directors, employees, or agents be liable for any direct, indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from (i) your use or inability to use the Service; (ii) any unauthorized access to or use of our servers and/or any personal information stored therein; (iii) any interruption or cessation of transmission to or from the Service; (iv) any bugs, viruses, trojan horses, or the like that may be transmitted to or through our Service by any third party; or (v) any errors or omissions in any content or for any loss or damage incurred as a result of the use of any content posted, emailed, transmitted, or otherwise made available through the Service, whether based on warranty, contract, tort (including negligence), or any other legal theory, even if we have been advised of the possibility of such damages.</p>

                                </div>
                            </section>
                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    9. Indemnification
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">9.1 Indemnification by You:</h3>
                                    <p>You agree to indemnify, defend, and hold harmless justdate.club, its subsidiaries, affiliates, officers, directors, agents, and employees from any claims, damages, obligations, losses, liabilities, costs, or debt, and expenses (including but not limited to attorney&apos;s fees) arising from:
                                        (a) your use of and access to the Service;
                                        (b) your violation of any term of these Terms;
                                        (c) your violation of any third party rights, including without limitation any copyright, property, or privacy right; or
                                        (d) any claim that your content caused damage to a third party. This defense and indemnification obligation will survive these Terms and your use of the Service.</p>

                                </div>
                            </section>
                            <section>
                                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                                    10. Governing Law and Dispute Resolution
                                </h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">10.1 Governing Law:</h3>
                                    <p>These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which justdate.club operates, without regard to its conflict of law provisions.</p>
                                    <h3 className="font-medium text-gray-900">10.2 Dispute Resolution:</h3>
                                    <p>Any disputes arising out of or relating to these Terms or your use of the Service shall be resolved first through good-faith negotiations between the parties. If a resolution cannot be reached, you agree that any unresolved dispute shall be subject to the exclusive jurisdiction of the courts located within the appropriate jurisdiction.</p>
                                </div>
                            </section>


                            <section className="pb-6">
                                <h2 className="text-lg font-semibold text-gray-900 mb-2"> 11. Miscellaneous</h2>
                                <div className="space-y-2">
                                    <h3 className="font-medium text-gray-900">11.1 Entire Agreement:</h3>
                                    <p>These Terms, together with our Privacy Policy and any other policies or guidelines incorporated herein by reference, constitute the entire agreement between you and justdate.club regarding your use of the Service.</p>
                                    <h3 className="font-medium text-gray-900">11.2 Severability:</h3>
                                    <p>If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will remain in full force and effect.</p>
                                    <h3 className="font-medium text-gray-900">11.3 Waiver:</h3>
                                    <p>Our failure to enforce any right or provision of these Terms shall not be deemed a waiver of such right or provision.</p>
                                    <h3 className="font-medium text-gray-900">11.4 Contact Information:</h3>
                                    <div className="space-y-4">
                                        <p>For any questions or concerns regarding these Terms or the Service, please contact us at:</p>

                                        <div className="space-y-2 ml-4">
                                            <p>
                                                <span className="font-medium">Email:</span>{" "}
                                                <a
                                                    href="mailto:support@justdate.club"
                                                    className="text-purple-600 hover:text-purple-800"
                                                >
                                                    support@justdate.club
                                                </a>
                                            </p>
                                        </div>

                                        <div className="mt-8 pt-6 border-t">
                                            <p className="text-gray-600">
                                                By using justdate.club, you acknowledge that you have read,
                                                understood, and agree to these Terms and Conditions, including
                                                any future updates or modifications.
                                            </p>
                                            <p className="mt-4 text-gray-600">
                                                Thank you for choosing justdate.club, and we look forward to
                                                providing you with a safe and engaging experience.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </section>
                        </div>
                    </ScrollArea>
                </motion.div>
            </motion.div>
        </div>
    );
}
