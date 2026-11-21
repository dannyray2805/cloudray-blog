---
title: "XenDesktop Studio error : Unable to contact the hypervisor"
pubDate: 2013-01-27
description: "Scenario Hypervisor: vSphere 5.x / ESXi 5.x Desktop Virtualization software: XenDesktop 5.x Error: Unable to connect to hypervisor….while connecting to the vcenter server using the Xendesktop deployment wizard When configuring initial connectivity between XenDesktop and vSphere h"
category: "Desktop Virtualization"
tags: ["vSphere 5","XenDesktop","Enterprise Virtualization"]
draft: false
---

<address><strong>Scenario</strong></address>
<address>Hypervisor: vSphere 5.x / ESXi 5.x</address>
<address>Desktop Virtualization software: XenDesktop 5.x</address>
<address> </address>
<address>Error: Unable to connect to hypervisor….while connecting to the vcenter server using the Xendesktop deployment wizard</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/01/xd1.png"><img loading="lazy" data-attachment-id="438" data-permalink="/cloudray-blog/assets/wordpress/2013/01/xd1.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/01/xd1.png" data-orig-size="344,194" data-comments-opened="1" data-image-title="xd1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/01/xd1.png" class="alignleft size-thumbnail wp-image-438" alt="xd1" src="/cloudray-blog/assets/wordpress/2013/01/xd1.png" width="150" height="84" srcset="/cloudray-blog/assets/wordpress/2013/01/xd1.png 150w, /cloudray-blog/assets/wordpress/2013/01/xd1.png 300w" sizes="auto, (max-width: 150px) 100vw, 150px" /></a></address>
<address>When configuring initial connectivity between XenDesktop and vSphere hypervisor, HTTPS communication is required for secure communication between the XenDesktop Desktop Delivery Controller (DDC) and the vCenter server. The default certificates that are provided with vSphere do not support communication with the DDC. In order to properly configure and secure communication, we need to use certificates that are signed by a commercial Certificate Authority (CA) or self-signed certificates on the vCenter server systems and the XenDesktop DDC.</address>
<address> </address>
<address><strong>Cause(s)</strong></address>
<address>Due to the mismatch in the vcenter server address (FQDN) in the certificate, the xendesktop was unable to communicate to the vcenter server throwing SSL certificate error. Added the below line in the Xendesktop Controller(aka DDC) server host file &#8211; C:\Windows\System32\drivers\etc\hosts (open with notepad and edit the file)</address>
<address>&lt;vCenter Server IP Address&gt; &lt;hit tab key&gt; &lt;vCenter Server FQDN&gt;</address>
<address>So address in XD should be in the format <a href="https://&lt;ControllerFQDN" rel="nofollow">https://&lt;ControllerFQDN</a> or IPAddress&gt;/sdk .</address>
<address>Alternate troubleshooting thoughts to fix this from vCenter certificate perspective is based on your situation:</address>
<ul>
<li><span style="font-size:12px;">Add &lt;vCenter Server FQDN&gt; as a CNAME (aliases) in DNS for the vcenter server</span></li>
<li><span style="font-size:12px;">Add &lt;vCenter Server FQDN&gt; as one of the names in the certificate route field (SAN=subject alternate name)</span></li>
<li><span style="font-size:12px;">Issue a new SSL certificate with the correct name for vcenter Server (appropriate FQDN and/or aliases (if any)</span></li>
</ul>
<address><span style="text-decoration:underline;">vSphere &#8211; Specific Issues</span> (<a href="http://support.citrix.com/article/CTX131512" rel="nofollow">http://support.citrix.com/article/CTX131512</a> )</address>
<address>If you are attempting to use HTTPS to communicate with vSphere, you must ensure that an appropriate SSL certificate is trusted by every XenDesktop Controller in the site. Details on how to do this if you are using the default vCenter certificate can be found in the product documentation.</address>
<address>If you are attempting to use HTTP to communicate with vSphere, ensure you have modified the vCenter configuration appropriately. Details on how to do this can be found in CTX125578 &#8211; XenDesktop Error: The hosting infrastructure could not be reached at the specified address</address>
<address><span style="color:#ff0000;">Ensure you are attempting to communicate with vCenter, not directly with an instance of ESXi.</span></address>
<address><span style="color:#ff0000;">Ensure that the URL you have specified for vCenter ends in /sdk, unless you have reconfigured your vCenter to use a different path.</span></address>
<address>[<em>Lines in RED were important for us to know if vCenter server or ESXi host was required by Xen DDC to connect.</em>]</address>
<address> </address>
<address><strong>Solution/Workaround</strong></address>
<address>To protect vSphere communications, Citrix recommends that you use HTTPS rather than HTTP. HTTPS requires digital certificates. Citrix recommends you use a digital certificate issued from a certificate authority in accordance with your organization&#8217;s security policy. If you are unable to use a digital certificate issued from a certificate authority, and your organization&#8217;s security policy permits it, you can use the VMware-installed self-signed certificate, with vSphere 4 or 4.1. To do this, login (RDP) to the XenDesktop Controller (aka DDC) and follow the below steps on the server itself:</address>
<ul>
<li><span style="font-size:12px;">Add the fully qualified domain name (FQDN) of the computer running vCenter Server to the hosts file on that server, located at %SystemRoot%/WINDOWS/system32/Drivers/etc/. Note that this step is required only if the FQDN of the computer running vCenter Server is not already present in the domain name system.</span></li>
<li><span style="font-size:12px;">Open Internet Explorer and enter the address of the computer running vCenter Server as <a href="https://FQDN" rel="nofollow">https://FQDN</a>.</span></li>
<li><span style="font-size:12px;">Accept the security warnings.</span></li>
<li><span style="font-size:12px;">Click the Certificate Error in the Security Status bar and select View certificates.</span></li>
<li><span style="font-size:12px;">Click Install certificate, and then click Next.</span></li>
<li><span style="font-size:12px;">Select Place all certificates in the following store, and then click Browse.</span></li>
<li><span style="font-size:12px;">Select the Show physical stores check box.</span></li>
<li><span style="font-size:12px;">Expand Trusted People and select Local Computer.</span></li>
<li><span style="font-size:12px;">Click OK, and then click Finish.</span></li>
</ul>
<address>Citrix edocs reference &#8211; <a href="http://support.citrix.com/proddocs/topic/xendesktop-rho/cds-vmware-rho.html " rel="nofollow">http://support.citrix.com/proddocs/topic/xendesktop-rho/cds-vmware-rho.html </a></address>
