---
title: "XenDesktop Studio error: The infrastructure is not responding…"
pubDate: 2013-08-23
description: "Scenario For the first time when you run the Site Configuration wizard in the Desktop Studio management console, at a point where you need to set the Host Connection, you provide your hypervisor information (in this case, it is VMware vSphere) such as Host Connection ashttps://<v"
category: "Desktop Virtualization"
tags: ["vSphere 5","XenDesktop","vSphere"]
draft: false
---

<address><strong>Scenario</strong></address>
<address>For the first time when you run the Site Configuration wizard in the Desktop Studio management console, at a point where you need to set the Host Connection, you provide your hypervisor information (in this case, it is VMware vSphere) such as Host Connection as<a href="https://%3Cvcenter/" rel="nofollow">https://&lt;vCenter</a> FQDN address&gt;/sdk followed by its administrative credentials and hit Next you get the error</address>
<address>&#8220;<span style="color:#ff0000;"><em>The infrastructure is not responding. There may be a problem  with the network configuration. Check the virtualization  infrastructure logs</em></span>.&#8221;</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/08/xd1.png"><img loading="lazy" data-attachment-id="1486" data-permalink="/cloudray-blog/assets/wordpress/2013/08/xd1.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/08/xd1.png" data-orig-size="475,390" data-comments-opened="1" data-image-title="xd1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/08/xd1.png" class="size-medium wp-image-1486 alignleft" alt="xd1" src="/cloudray-blog/assets/wordpress/2013/08/xd1.png" width="300" height="246" srcset="/cloudray-blog/assets/wordpress/2013/08/xd1.png 300w, /cloudray-blog/assets/wordpress/2013/08/xd1.png 150w, /cloudray-blog/assets/wordpress/2013/08/xd1.png 475w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address><strong>Cause</strong></address>
<address>1) Probable causes for this type of error usually is due to one of the following:</address>
<address>2) vCenter server (IP address) is not reachable</address>
<address>3) vCenter server related services are not running</address>
<address>4) The administrative credentials does not have permission to the vCenter and/or credential that you are using to connect to the Desktop Studio does not have vCenter Administrator priviledges.</address>
<address><strong>Solution</strong></address>
<address>Ensure vCenter server ip address/FQDN is pingable/reachable from XenDesktop delivery controller (DDC)</address>
<address>Ensure both the vCenter server services are in running state &#8211; Web services and vCenter server services</address>
<address>Login to the vCenter server using vSphere Client (downloaded from the ESXi host ip address when opened from a browser)</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/08/xd2.png"><img loading="lazy" data-attachment-id="1487" data-permalink="/cloudray-blog/assets/wordpress/2013/08/xd2.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/08/xd2.png" data-orig-size="769,245" data-comments-opened="1" data-image-title="xd2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/08/xd2.png" class=" wp-image-1487 alignleft" alt="xd2" src="/cloudray-blog/assets/wordpress/2013/08/xd2.png" width="300" height="95" srcset="/cloudray-blog/assets/wordpress/2013/08/xd2.png 300w, /cloudray-blog/assets/wordpress/2013/08/xd2.png 600w, /cloudray-blog/assets/wordpress/2013/08/xd2.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a> <a href="/cloudray-blog/assets/wordpress/2013/08/xd3.png"><img loading="lazy" data-attachment-id="1488" data-permalink="/cloudray-blog/assets/wordpress/2013/08/xd3.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/08/xd3.png" data-orig-size="625,477" data-comments-opened="1" data-image-title="xd3" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/08/xd3.png" class=" wp-image-1488 alignleft" alt="xd3" src="/cloudray-blog/assets/wordpress/2013/08/xd3.png" width="240" height="182" srcset="/cloudray-blog/assets/wordpress/2013/08/xd3.png 300w, /cloudray-blog/assets/wordpress/2013/08/xd3.png 240w, /cloudray-blog/assets/wordpress/2013/08/xd3.png 480w, /cloudray-blog/assets/wordpress/2013/08/xd3.png 150w" sizes="auto, (max-width: 240px) 100vw, 240px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address><span style="line-height:1.5;">In vCenter GUI, highlight the root folder in the console tree i.e. vCenter FQDN/IP address. On the right panel, go to the Permissions tab.</span></address>
<address>Add Domain or vCenter Administrator ID and grant it &#8216;Administrator&#8217; role in vCenter.</address>
