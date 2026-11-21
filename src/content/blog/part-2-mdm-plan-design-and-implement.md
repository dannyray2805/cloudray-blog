---
title: "Part 2 : MDM Plan, Design and Implement"
pubDate: 2014-08-11
description: "In Part1 of the MDM series, we talked about the initial phase of the project which includes – Assess your environment, Identify types of users/groups, level of access and the different MDM/MEM/MAM profiles based on the criteria to implement MDM in an on-premise deployment scenari"
category: "Enterprise Virtualization"
tags: ["AirWatch","MAM","MCM","MDM","MEM","Mobility"]
draft: false
---

<address>In <a title="Part1: MDM-Assess, Identify and Get Started…" href="/cloudray-blog/articles/part1-mdm-assess-identify-and-get-started/">Part1</a> of the MDM series, we talked about the initial phase of the project which includes &#8211; Assess your environment, Identify types of users/groups, level of access and the different MDM/MEM/MAM profiles based on the criteria to implement MDM in an on-premise deployment scenario.</address>
<address>In this part, I would like to share the Architecture, Components, Checklist for network/port requirements, firewall rules  and lastly the systematic approach to configure and roll-out device and user enrollment with appropriate profiles/rules propagated based on the profile definition. For those who are not aware of the acronyms, please scroll down to the bottom of this blog. The topics that I am unable to cover is MCM, Apple Configuration, Public and Intranet Application configuration and many other ones which may be required in a cloud deployment scenario or in a large scale deployment.</address>
<address><strong>Architecture</strong></address>
<address>This is a basic on-premise deployment with NO (high availability, redundancy, SaaS) capabilities and with a capacity of upto 2000 devices/users. </address>
<address><a href="/cloudray-blog/assets/wordpress/2014/08/aw1.png"><img loading="lazy" data-attachment-id="1964" data-permalink="/cloudray-blog/assets/wordpress/2014/08/aw1.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/08/aw1.png" data-orig-size="977,498" data-comments-opened="1" data-image-title="aw1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/08/aw1.png" class="alignnone wp-image-1964 size-large" src="/cloudray-blog/assets/wordpress/2014/08/aw1.png" alt="aw1"   srcset="/cloudray-blog/assets/wordpress/2014/08/aw1.png 640w, /cloudray-blog/assets/wordpress/2014/08/aw1.png 150w, /cloudray-blog/assets/wordpress/2014/08/aw1.png 300w, /cloudray-blog/assets/wordpress/2014/08/aw1.png 768w, /cloudray-blog/assets/wordpress/2014/08/aw1.png 977w" sizes="(max-width: 640px) 100vw, 640px" /></a></address>
<address> </address>
<address><b>AirWatch Roles and Services</b></address>
<address>Below table will provide you an idea on your MDM Infrastructure requirement in terms of number of servers, number of Operating Systems (MS OS &amp; SQL Licenses), network/VLAN (generally network layout will be between two zones &#8211; Internal/Production and DMZ on the corporate network and public IP/FQDN and CA-signed Public SSL Certificate on the Internet/world side) . </address>
<address><a href="/cloudray-blog/assets/wordpress/2014/08/aw2.png"><img loading="lazy" data-attachment-id="1973" data-permalink="/cloudray-blog/assets/wordpress/2014/08/aw2.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/08/aw2.png" data-orig-size="824,398" data-comments-opened="1" data-image-title="aw2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/08/aw2.png" class="alignnone size-large wp-image-1973" src="/cloudray-blog/assets/wordpress/2014/08/aw2.png" alt="aw2"   srcset="/cloudray-blog/assets/wordpress/2014/08/aw2.png 640w, /cloudray-blog/assets/wordpress/2014/08/aw2.png 150w, /cloudray-blog/assets/wordpress/2014/08/aw2.png 300w, /cloudray-blog/assets/wordpress/2014/08/aw2.png 768w, /cloudray-blog/assets/wordpress/2014/08/aw2.png 824w" sizes="(max-width: 640px) 100vw, 640px" /></a></address>
<address><b>AirWatch Software/Components Requirements</b></address>
<address>Before you start building the servers, it is always a good practice to know the software and pre-requisite requirements to save time and avoid getting into obstacles at the initial stage. Following table is a snapshot of those basic requirements to get started.</address>
<address><a href="/cloudray-blog/assets/wordpress/2014/08/aw3.png"><img loading="lazy" data-attachment-id="1976" data-permalink="/cloudray-blog/assets/wordpress/2014/08/aw3.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/08/aw3.png" data-orig-size="1263,461" data-comments-opened="1" data-image-title="aw3" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/08/aw3.png" class="alignnone size-large wp-image-1976" src="/cloudray-blog/assets/wordpress/2014/08/aw3.png" alt="aw3"   srcset="/cloudray-blog/assets/wordpress/2014/08/aw3.png 640w, /cloudray-blog/assets/wordpress/2014/08/aw3.png 150w, /cloudray-blog/assets/wordpress/2014/08/aw3.png 300w, /cloudray-blog/assets/wordpress/2014/08/aw3.png 768w, /cloudray-blog/assets/wordpress/2014/08/aw3.png 1024w, /cloudray-blog/assets/wordpress/2014/08/aw3.png 1263w" sizes="(max-width: 640px) 100vw, 640px" /></a></address>
<address><b>AirWatch Network/Port Requirements</b></address>
<address>The next in the design/implementation phase is the network/port and firewall requirements to have a seamless communication between the following components:</address>
<address>Mobile Device(Internet) → Device Services</address>
<address>Mobile Device(Internet) → Secure Email Gateway (SEG) → Email Services (Internal/Corporate network)</address>
<address>Device Services(DMZ) → MDM Database/Corporate Resources (Internal/Corporate network)</address>
<address>Below table may provide the visibility and help in defining the network rules in your environment:</address>
<address><a href="/cloudray-blog/assets/wordpress/2014/08/aw4.png"><img loading="lazy" data-attachment-id="1982" data-permalink="/cloudray-blog/assets/wordpress/2014/08/aw4.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/08/aw4.png" data-orig-size="1288,477" data-comments-opened="1" data-image-title="aw4" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/08/aw4.png" class="alignnone size-large wp-image-1982" src="/cloudray-blog/assets/wordpress/2014/08/aw4.png" alt="aw4"   srcset="/cloudray-blog/assets/wordpress/2014/08/aw4.png 640w, /cloudray-blog/assets/wordpress/2014/08/aw4.png 1280w, /cloudray-blog/assets/wordpress/2014/08/aw4.png 150w, /cloudray-blog/assets/wordpress/2014/08/aw4.png 300w, /cloudray-blog/assets/wordpress/2014/08/aw4.png 768w, /cloudray-blog/assets/wordpress/2014/08/aw4.png 1024w" sizes="(max-width: 640px) 100vw, 640px" /></a></address>
<address> </address>
<address>The MDM related services/components can be installed on a single big server or can be distributed into more than one servers as in our case, the services such as ACC, AWCM can be either installed in DMZ and/or internal network depending on your network layout and choice. </address>
<address>CloudMessaging Status URL: <a href="https://&lt;mdm.domain.com&#038;gt" rel="nofollow">https://&lt;mdm.domain.com&#038;gt</a>;:2001/awcm/status<br />
Secure Email Gateway URL : <a href="https://&lt;mdm.domain.com&gt;/segconsole/management.ashx" rel="nofollow">https://&lt;mdm.domain.com&gt;/segconsole/management.ashx</a></address>
<address>where, mdm.domain.com is the public FQDN or IP address of your MDM server which users (sometimes admin on behalf of users) connect to from their device to enroll/register the device with your MDM environment.</address>
<address> </address>
<address>In my next part in this series, will cover the configuration and management of Users, Devices, Groups, Profiles etc. from MDM Console.</address>
<address> </address>
<address>to be continued&#8230;</address>
<address>=======================================================================</address>
<address><strong>Acronym:</strong></address>
<address>MDM = Mobile Device Management</address>
<address>MEM = Mobile Email Management</address>
<address>MAM = Mobile Application Management</address>
<address>MCM = Mobile Content Management</address>
