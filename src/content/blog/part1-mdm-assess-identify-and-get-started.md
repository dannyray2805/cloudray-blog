---
title: "Part1: MDM-Assess, Identify and Get Started…"
pubDate: 2014-07-25
description: "Without any adieu and to put down all that I have in my head right now, let me get started right away 🙂 In general, there are very limited resources related to an MDM solution online. Most of the vendor related documents are not available publicly, you get access to them by regi"
category: "MDM"
tags: ["MDM","Mobility"]
draft: false
---

<address>Without any adieu and to put down all that I have in my head right now, let me get started right away 🙂</address>
<address> </address>
<address>In general, there are very limited resources related to an MDM solution online. Most of the vendor related documents are not available publicly, you get access to them by registration with one of them. Having said that, I would like to share my experience with design and deployment of an on-premise MDM deployment i.e. Airwatch. I would try to keep this series as general as possible, however will be specific in terms of examples to Airwatch only. </address>
<address><strong>Key requirements for a MDM deployment &amp; use-case in any organisation:</strong></address>
<address># Corporate Device Security and Control</address>
<address># Data Protection, Control and Integrity</address>
<address># Email Security and Encryption (This can be optional for many organisations who already have Email proxy server in-place, so may not add the email secure gateway feature available with MDM. Other ways to deal with this is to either route all email traffic via MDM Email gateway (proxy) or create a (OU) policy on your directory services environment to route mobile device email (incoming/outgoing) traffic via MDM email gateway. This may be an additional administrative tasks and time-consuming depending on your organisation&#8217;s security, network and other stakeholders&#8217; agreement/approval).</address>
<address><strong>Assess, Identify &amp; Categorise the environment:</strong></address>
<address># <span style="text-decoration:underline;">Number of Users</span> and categorise them based on Organisational Structure/Hierarchy</address>
<address># <span style="text-decoration:underline;">Number of Devices</span> which may include Corporate- Dedicated, Corporate-Shared and/or Employee-Owned (BYOD)</address>
<address># <span style="text-decoration:underline;">Number of Users with Corporate Email Accounts</span> (mostly this will be same as number of users)</address>
<address># <span style="text-decoration:underline;">Understand Organisational Hierarchy/structure</span> and document your MDM deployment accordingly. Keep in mind to simplify and less-complex while creating MDM organisational groups.</address>
<address># <span style="text-decoration:underline;">Types of Mobile platforms</span> to be considered as part of the corporate standards &#8211; Windows Mobile, iOS and/or Android are the primary and commonly-used platforms in large corporate environment.</address>
<address># <span style="text-decoration:underline;">Types of Mobile Device Make &amp; Model</span> (importantly, ensure your MDM vendor supports these models/Version etc.) such as Samsung Samsung (Samsung for Enterprise &#8211; SAFE)</address>
<address># Existing Blackberry environment &#8211; plan and decide on the approach to either integrate with your new MDM solution, run it in parallel/isolated or phase-out and roll-out the MDM as your primary mobility solution.</address>
<address><strong>Basic Principle/Best Practices:</strong></address>
<address># As with any deployments &#8211; keep the environment as simple as possible.</address>
<address># Create less number of user categories/profiles  in terms of their access level, restrictions and compliance rules.</address>
<address># Leverage by creating custom user groups within MDM admin console to delegate and administer user-level access.</address>
<address># Ensure Policies are applied at the root level and avoid applying sub-policies.</address>
<address># Create less number of custom (within MDM Admin Console) or directory (e.g. AD) to avoid complexities.</address>
<address># Always a good practice to use the latest Device Make and Model, OEM versions (e.g. Samsung SAFE v4.0+, Knox, iPhone5/iOS v7.0+ etc.)</address>
<address># Good to list/document the limitations of your MDM solution. (This may be limited from vendor documentation but you are going to find few to considerable limitations post production and over a period of time). Mostly the responses to this limitation may be either supported in the next release, work in progress or may not be supported by OEM/MDM)</address>
<address><strong>Design of User/Device Profiles &#8211; Categorization and Restriction-levels:</strong></address>
<address># Email and Device Passcode profiles ideally should be same across the organisation. This policy is important from the first level of security perspective. This is like the main entrance of your house. Device Passcode is the gate of your premises and Email security is like the door to your house. Then you have all locks and checks within your house (MDeviceM/MContentM/MAppM so on so forth)</address>
<address># High means Highest Security and Control. It is like All Block and Open upon request/business justification.</address>
<address># Medium means Basic/Core Security plus the MAM-level control</address>
<address># Low means All Open Except Email/Passcode policies in-place</address>
<address>Below is an sample Profile table which one can use to chalk out the approach for their deployment in terms of security, restrictions, Email, Application and Data:</address>
<address><a href="/cloudray-blog/assets/wordpress/2014/07/mdm11.png"><img loading="lazy" data-attachment-id="1901" data-permalink="/cloudray-blog/assets/wordpress/2014/07/mdm11.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/mdm11.png" data-orig-size="826,115" data-comments-opened="1" data-image-title="mdm1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/mdm11.png" class="alignnone wp-image-1901 size-full" src="/cloudray-blog/assets/wordpress/2014/07/mdm11.png" alt="" width="826" height="115" srcset="/cloudray-blog/assets/wordpress/2014/07/mdm11.png 826w, /cloudray-blog/assets/wordpress/2014/07/mdm11.png 150w, /cloudray-blog/assets/wordpress/2014/07/mdm11.png 300w, /cloudray-blog/assets/wordpress/2014/07/mdm11.png 768w" sizes="auto, (max-width: 826px) 100vw, 826px" /></a></address>
<address> </address>
<address><strong>Next Part:</strong></address>
<address>In my next part of the MDM series, I&#8217;ll cover the design/deployment phase and explain the functions of each feature, components of the solution. I haven&#8217;t decided on the number of parts to this series but will know as I write along the way. </address>
<address>Architecture (Components, server/network/database requirements)</address>
<address>Organisation/User Group Management</address>
<address>Profile Management</address>
<address>Application Management (Public/Internal)</address>
