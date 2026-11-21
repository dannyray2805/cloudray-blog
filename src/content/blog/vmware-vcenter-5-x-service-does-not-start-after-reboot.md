---
title: "VMware vCenter 5.x service does not start after reboot"
pubDate: 2012-12-09
description: "Issue: VMware VirtualCenter Server service does not start after reboot of the vCenter Server. Below is the error when restarting vcenter service manually post reboot: Following events are logged in windows event logs: Event ID:7024: The VMware VirtualCenter Server service termina"
category: "Enterprise Virtualization"
tags: ["troubleshooting","vSphere 5","vSphere"]
draft: false
---

<address><strong><a href="/cloudray-blog/assets/wordpress/2012/12/vc12.jpg"><img loading="lazy" data-attachment-id="1212" data-permalink="/cloudray-blog/assets/wordpress/2012/12/vc12.jpg" data-orig-file="/cloudray-blog/assets/wordpress/2012/12/vc12.jpg" data-orig-size="365,206" data-comments-opened="1" data-image-title="vc1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2012/12/vc12.jpg" class="alignleft size-full wp-image-1212" alt="vc1" src="/cloudray-blog/assets/wordpress/2012/12/vc12.jpg" width="365" height="206" srcset="/cloudray-blog/assets/wordpress/2012/12/vc12.jpg 365w, /cloudray-blog/assets/wordpress/2012/12/vc12.jpg 150w, /cloudray-blog/assets/wordpress/2012/12/vc12.jpg 300w" sizes="auto, (max-width: 365px) 100vw, 365px" /></a>Issue</strong>: VMware VirtualCenter Server service  does not start after reboot of the vCenter Server. Below is the error when restarting  vcenter service manually post reboot:</address>
<address> </address>
<address>Following events are logged  in windows event logs:</address>
<address><strong>Event ID:7024</strong>: The VMware VirtualCenter Server service terminated with service-specific error The system cannot find the file specified..</address>
<address><strong>Event ID: 1000</strong>: The description for Event ID 1000 from source VMware VirtualCenter Server cannot be found. Either the component that raises this event is not installed on your local computer or the installation is corrupted. You can install or repair the component on the local computer. If the event originated on another computer, the display information had to be saved with the event. The following information was included with the event:</address>
<address>Failed to intialize VMware VirtualCenter. Shutting down&#8230;the message resource is present but the message is not found in the string/message table</address>
<address><strong>Cause/Solution</strong>: As it turned out, this problem was related to having IIS on the server (Virtual Center runs Apache web server). Stop the following services:</address>
<address><span style="color:#000000;font-size:.9em;line-height:1.5em;text-align:justify;">&gt;&gt;IIS Admin Service</span></address>
<address><span style="color:#000000;font-size:.9em;line-height:1.5em;text-align:justify;">&gt;&gt;World Wide Publishing</span></address>
<address>Now, try starting the “VMware VirtualCenter Server” service, it takes few seconds/minutes but gets started! Then manually start the “VMware VirtualCenter Management Webservices”.</address>
