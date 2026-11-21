---
title: "Part 3 : MDM Configuration and Administration"
pubDate: 2014-08-11
description: "The Part 3 of this MDM blog series is in continuation of the Part 2 where we went through the design and implementation phase. Configuration and Management for Users, Devices, Email and Application In Airwatch you have the option to modify the capability of your device (if you ch"
category: "MDM"
tags: ["AirWatch","MDM","Mobility"]
draft: false
---

<address>The Part 3 of this MDM blog series is in continuation of the <a title="Part 2 : MDM Plan, Design and Implement" href="/cloudray-blog/articles/part-2-mdm-plan-design-and-implement/" target="_blank">Part 2</a> where we went through the design and implementation phase.</address>
<address><strong>Configuration and Management for Users, Devices, Email and Application</strong></address>
<address>In Airwatch you have the option to modify the capability of your device (if you choose to enable self service type of administrative tasks to your end-users apart from admins). Below are the type of Roles available on an Organisation or User level</address>
<address>→ Full Access (default)<br />
→ Basic Access<br />
→ Custom (you can create a access catalog with selective capabilities that you want your users and/or admins to have, the URL usually will be <a href="https://&lt;publicmdmserverFQDNorIPaddress&gt;/mydevice" rel="nofollow">https://&lt;publicmdmserverFQDNorIPaddress&gt;/mydevice</a> e.g. <a href="https://mdm.domain.com/mydevice" rel="nofollow">https://mdm.domain.com/mydevice</a>) </address>
<address>Following can be a high-level implementation and administration tasks involved in a MDM deployment: Please note there can be additional tasks based on the specifics of your project such as Intranet Apps, Corporate Data Access/Share etc. </address>
<address><strong>Note</strong>: The terms and steps may vary depending on the MDM vendor. </address>
<address>Before I start to pen down my thoughts, experiences, would like to share a very basic and high-level overview of the User to Device to App Relationship or Management. It may be vary depending on your organisational structure, architecture, design style. In an attempt to represent this with clarity, sharing you this diagram. Hope it helps you in understanding and deployment. Also, note that I may modify this if I think something is missing or needs correction.</address>
<address><a href="/cloudray-blog/assets/wordpress/2014/08/aw6.png"><img loading="lazy" data-attachment-id="2001" data-permalink="/cloudray-blog/assets/wordpress/2014/08/aw6.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/08/aw6.png" data-orig-size="1260,850" data-comments-opened="1" data-image-title="aw6" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/08/aw6.png" class="alignnone size-large wp-image-2001" src="/cloudray-blog/assets/wordpress/2014/08/aw6.png" alt="aw6"   srcset="/cloudray-blog/assets/wordpress/2014/08/aw6.png 640w, /cloudray-blog/assets/wordpress/2014/08/aw6.png 150w, /cloudray-blog/assets/wordpress/2014/08/aw6.png 300w, /cloudray-blog/assets/wordpress/2014/08/aw6.png 768w, /cloudray-blog/assets/wordpress/2014/08/aw6.png 1024w, /cloudray-blog/assets/wordpress/2014/08/aw6.png 1260w" sizes="(max-width: 640px) 100vw, 640px" /></a></address>
<address><strong>User Management</strong></address>
<address style="padding-left:30px;">º Create Organisation Group (Custom and/or Directory)</address>
<address style="padding-left:30px;">º Add/Register Users, Device(s) in MDM Console in bulk or one at a time depending on the user-base and demand in your organisation</address>
<address style="padding-left:30px;">º Create User Group (Custom and/or Directory)</address>
<address><strong>Smart Group</strong> is mainly used on the application side. It is used when a specific App is pushed via App Catalog to specific user groups.</address>
<address><strong>User Group</strong> is primarily used on the user level. Specific users are added to user group based on the profile, level of access, security and/or restrictions. And also used in line with the smart group. Users Group is added to specific Smart Group for grant access to specific apps.</address>
<address><strong>Device Management using MDM Profiles and Compliance Rules</strong></address>
<address>Create following Profiles based on the level of security to be applied on user or user group-level (For example: HIGH/MED/LOW). For Passcode and EAS, recommended is to have a single profile across of users/groups.</address>
<address style="padding-left:30px;">º Passcode<br />
º Exchange Active Sync<br />
º Restrictions (mostly device related and telecom/data)<br />
º Compliance Policies (Whitelist/Blacklist)</address>
<address><strong>Email Management</strong></address>
<address style="padding-left:30px;">º Enable Exchange Active Sync (EAS) in your environment (Enable EAS policy/service in Active Directory domain) for your users.</address>
<address style="padding-left:30px;">º Restrict/Limit users to specific device(s) (MAC/IMEI/deviceID) and/or specific number of devices (1,2,&#8230;n) (This may be optional and is required when your EAS traffic routes from an already existing spam filter engine (e.g. barracuda) and you may want to restrict the new EAS traffic from MDM deployment route through SEG or SMG thus allowing users to enroll to only 1 or 2 devices. This may be experimental as I had some issues during my testing. So please test and ensure it works. Please refer <a title="Enable a Device for Exchange ActiveSync" href="http://technet.microsoft.com/en-in/library/bb266947" target="_blank">Enable a Device for Exchange ActiveSync</a> for more info on how to)</address>
<address style="padding-left:30px;">º Email Domain Registration (similar to user addition or device registration in Airwatch portal/environment)</address>
<address style="padding-left:30px;">º Integrate your email management with vendor provided applications such as the following:</address>
<address style="padding-left:60px;">→ Email Client &#8211; Configuring and accessing corporate emails using vendor email client. (By default, native device email client is used)</address>
<address style="padding-left:60px;">→ Browser &#8211; Opening links in vendor browser. (By default, native device web browser is used)</address>
<address style="padding-left:60px;">→ Secure Content Locker (SCL) &#8211; for opening attachments in encrypted mode within a container. (You may configure unencrypted and opening attachment directly without SCL)</address>
<address><strong>Application Management</strong></address>
<address style="padding-left:30px;">° Add Internal, Public Applications in the MDM Console manager. Most of the applications are either available from App Store or Google Play or Windows Store. Additional specific apps can be imported as SDKs or App profiles.</address>
<address style="padding-left:30px;">° Either let users control Public Apps using Google Play, or restrict using App Catalog with whitelist/blacklist Apps list/compliance rules.</address>
<address> </address>
<address><strong>Note/Checklist when Managing Android Devices</strong></address>
<address><strong>NOTE 1</strong></address>
<address>iOS Devices are easy to configure and manage compared to Android Devices. Having said that with the introduction of Samsung SAFE and KNOX, android devices are marching towards a sofiscated and secured device in the next months/years to come.Therefore, you may find several restrictions and configuration settings which either does not work or need to configure it with certain services turned on such as background data service, non-market app install allowed, several system services turned on. Google Play needs to be enabled to install public apps managed via MAM solution. Quick checklist you may want to consider while managing android devices:</address>
<address style="padding-left:30px;">→ Settings &gt; Security &gt; Unknown sources &gt; Allow installation of apps from sources other than the Play Store is checked. (Else third party or non-market app install is blocked)</address>
<address style="padding-left:30px;">→ Settings &gt; Security &gt; Verify apps is unchecked</address>
<address><a href="/cloudray-blog/assets/wordpress/2014/08/aw5.png"><img loading="lazy" data-attachment-id="1994" data-permalink="/cloudray-blog/assets/wordpress/2014/08/aw5.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/08/aw5.png" data-orig-size="216,336" data-comments-opened="1" data-image-title="aw5" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/08/aw5.png" class="alignnone wp-image-1994 size-medium" src="/cloudray-blog/assets/wordpress/2014/08/aw5.png" alt="" width="192" height="300" srcset="/cloudray-blog/assets/wordpress/2014/08/aw5.png 192w, /cloudray-blog/assets/wordpress/2014/08/aw5.png 96w, /cloudray-blog/assets/wordpress/2014/08/aw5.png 216w" sizes="auto, (max-width: 192px) 100vw, 192px" /></a></address>
<address> <strong>NOTE 2</strong></address>
<address> Public Apps when pushed via App Catalog fails to install if Google Play is disabled using policy. Currently, this does not work, therefore you must enable Google Play to install the public apps. In a real-time scenario, you may follow it using one of the following ways:</address>
<address style="padding-left:30px;">º Enable Google Play in the &#8216;Restriction&#8217; profile for all users/device platforms.<br />
º Enable Google Play → Install the required Public Apps → Test → Disable Google Play by modifying the &#8216;Restriction&#8217; profile. (This will be tedious if you need to do it every time an user requests for &#8216;n&#8217; number of devices).<br />
º Enable Google Play in &#8216;Restriction&#8217; profile and then configure Whitelist/Blacklist Apps list/compliance policy.<br />
º Create separate &#8216;Restriction&#8217; profile for specific usergroups who require Google Play and require public apps.</address>
<address style="padding-left:30px;"> </address>
<address>In my next part of the MDM series, will share a little more on the services that enables the MDM environment. And also FAQs and Issues/workarounds based on real-time scenarios. Apart from this, also would create a separate blog on AirWatch and XenMobile side-by-side on  Architecture, Components, Editions, High-level comparison. Hope I keep the promise 🙂</address>
<address> </address>
<address>Till then&#8230;have fun n spread peace n happiness&#8230;</address>
