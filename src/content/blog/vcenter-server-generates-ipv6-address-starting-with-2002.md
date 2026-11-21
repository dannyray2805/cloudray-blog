---
title: "vCenter Server generates IPv6 address starting with 2002"
pubDate: 2014-07-11
description: "Scenario While troubleshooting communication error & conflicts on one of the production vCenter Server, stumped into this issue. Even though the IPv6 is unchecked under IP/DNS properties windows, the server generates a IPv6 address that starts with 2002. You can see this address "
category: "Enterprise Virtualization"
tags: ["vSphere 5","vSphere"]
draft: false
---

<address><strong>Scenario</strong></address>
<address>While troubleshooting communication error &amp; conflicts on one of the production vCenter Server, stumped into this issue. Even though the IPv6 is unchecked under IP/DNS properties windows, the server generates a IPv6 address that starts with 2002. You can see this address when you run ipconfig/all on the vCenter Server in question. Below is the output for your reference.</address>
<address>Tunnel adapter 6TO4 Adapter:</address>
<address>
<address>Connection-specific DNS Suffix  . :<br />
Description . . . . . . . . . . . : Microsoft 6to4 Adapter<br />
Physical Address. . . . . . . . . : 00-00-00-00-00-00-00-E0<br />
DHCP Enabled. . . . . . . . . . . : No<br />
Autoconfiguration Enabled . . . . : Yes<br />
IPv6 Address. . . . . . . . . . . : <strong>2002:ad0a:196::ad0a:196</strong>(Preferred)<br />
Default Gateway . . . . . . . . . :<br />
DNS Servers . . . . . . . . . . . : xxx.xx.x.x<br />
xxx.xx.x.x<br />
NetBIOS over Tcpip. . . . . . . . : Disabled</address>
<address> </address>
<div>
<address><a><strong>About the 6to4 tunneling protocol :</strong> </a>By default, the 6to4 tunneling protocol is enabled in Windows 7, Windows Vista, Windows Server 2008 R2, and Windows Server 2008 when an interface is assigned a public IPv4 address (that is, an IPv4 address that is not in the ranges 10.0.0.0/8, 172.16.0.0/12, or 192.168.0.0/16). 6to4 automatically assigns an IPv6 address to the 6to4 tunneling interface for each such address that is assigned, and 6to4 will dynamically register these IPv6 addresses on the assigned DNS server. If this behavior is not desired, we recommend that you disable IPv6 tunnel interfaces on the affected hosts. Alternatively, the 6to4 network adapter driver will be visible in the device manager. Below is the screen capture for your reference:</address>
</div>
<address><a href="/cloudray-blog/assets/wordpress/2014/07/vc1.png"><img loading="lazy" data-attachment-id="1824" data-permalink="/cloudray-blog/assets/wordpress/2014/07/vc1.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/vc1.png" data-orig-size="315,151" data-comments-opened="1" data-image-title="vc1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/vc1.png" class="alignleft wp-image-1824 size-thumbnail" src="/cloudray-blog/assets/wordpress/2014/07/vc1.png" alt="vc1" width="150" height="71" srcset="/cloudray-blog/assets/wordpress/2014/07/vc1.png 150w, /cloudray-blog/assets/wordpress/2014/07/vc1.png 300w" sizes="auto, (max-width: 150px) 100vw, 150px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>  </address>
<address><strong>Cause</strong></address>
<address>This may sometimes create conflicts in network communication within vCenter Server components such as login failure using vSphere Client. If  are not using IPv6 in your environment it is recommended to turn it off. (Also, based on Microsoft recommendations) </address>
<address><strong>Resolution</strong></address>
<address>Follow the steps involved in the below MS article to modify registry settings on the affected server. Automatically disable or re-enable IPv6 or its components- <a href="http://support.microsoft.com/kb/929852">http://support.microsoft.com/kb/929852</a> . To disable certain IPv6 components, follow these steps:</address>
</address>
<address>&gt; Click Start, type regedit in the Start Search box, and then click regedit.exe in the Programs list.<br />
&gt; In the User Account Control dialog box, click Continue.<br />
&gt; In Registry Editor, locate and then click the following registry subkey:<br />
HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\Tcpip6\Parameters\<br />
&gt; Double-click DisabledComponents to change the DisabledComponents entry. </address>
<address><strong>Note </strong>If the DisabledComponents entry is unavailable, you must create it. To do this, follow these steps:<br />
In the Edit menu, point to New, and then click DWORD (32-bit) Value.</address>
<address><a href="/cloudray-blog/assets/wordpress/2014/07/vc2.png"><img loading="lazy" data-attachment-id="1825" data-permalink="/cloudray-blog/assets/wordpress/2014/07/vc2.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/vc2.png" data-orig-size="332,190" data-comments-opened="1" data-image-title="vc2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/vc2.png" class="alignleft wp-image-1825 size-thumbnail" src="/cloudray-blog/assets/wordpress/2014/07/vc2.png" alt="vc2" width="150" height="85" srcset="/cloudray-blog/assets/wordpress/2014/07/vc2.png 150w, /cloudray-blog/assets/wordpress/2014/07/vc2.png 300w" sizes="auto, (max-width: 150px) 100vw, 150px" /></a> <a href="/cloudray-blog/assets/wordpress/2014/07/vc3.png"><img loading="lazy" data-attachment-id="1826" data-permalink="/cloudray-blog/assets/wordpress/2014/07/vc3.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/vc3.png" data-orig-size="736,197" data-comments-opened="1" data-image-title="vc3" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/vc3.png" class="alignleft wp-image-1826 size-medium" src="/cloudray-blog/assets/wordpress/2014/07/vc3.png" alt="vc3" width="300" height="80" srcset="/cloudray-blog/assets/wordpress/2014/07/vc3.png 300w, /cloudray-blog/assets/wordpress/2014/07/vc3.png 600w, /cloudray-blog/assets/wordpress/2014/07/vc3.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>&gt; Type<strong> DisabledComponents</strong>, and then press Enter. Double-click DisabledComponents.</address>
<address>&gt; Type <strong>0x01</strong> to disable IPv6 on all tunnel interfaces. These include Intra-Site Automatic Tunnel Addressing Protocol (ISATAP), 6to4, and Teredo. </address>
<address>&gt; Reboot the server post the registry change. Once the server is online, verify by running ipconfig/all and device manager to see if the 6to4 adapter and all ISATAP adapters are gone.</address>
<address>
<div><a href="/cloudray-blog/assets/wordpress/2014/07/vc4.png"><img loading="lazy" data-attachment-id="1827" data-permalink="/cloudray-blog/assets/wordpress/2014/07/vc4.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/vc4.png" data-orig-size="311,119" data-comments-opened="1" data-image-title="vc4" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/vc4.png" class="alignleft wp-image-1827 size-thumbnail" src="/cloudray-blog/assets/wordpress/2014/07/vc4.png" alt="vc4" width="150" height="57" srcset="/cloudray-blog/assets/wordpress/2014/07/vc4.png 150w, /cloudray-blog/assets/wordpress/2014/07/vc4.png 300w" sizes="auto, (max-width: 150px) 100vw, 150px" /></a></div>
</address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>You should be all set now. </address>
<address>&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-</address>
<address>Type any of the following values in the Value data field to configure the IPv6 protocol to the intended state, and then click OK:</address>
<address>Type 0 to re-enable all IPv6 components (Windows default setting).<br />
Type 0xffffffff to disable all IPv6 components except the IPv6 loopback interface. This value also configures Windows to prefer using IPv4 over IPv6 by changing entries in the prefix policy table. For more information, seeSource and destination address selection.<br />
Type 0x20 to prefer IPv4 over IPv6 by changing entries in the prefix policy table.<br />
Type 0x10 to disable IPv6 on all nontunnel interfaces (both LAN and Point-to-Point Protocol [PPP] interfaces).</address>
<address>Type 0x11 to disable all IPv6 interfaces except for the IPv6 loopback interface.</address>
<address> </address>
<address>
<div>If you wish to know more, visit this blog: <a href="http://blogs.technet.com/b/askpfeplat/archive/2013/11/18/ipv6-for-the-windows-administrator-the-2002-6to4-tunnel-address-and-its-impact.aspx">IPv6 for the Windows Administrator: The 2002: (6to4 Tunnel) Address and its Impact</a> from Microsoft TechNet which details what is 6to4 tunneling/IPv6 address and its impact on the Directory services &#8211; AD/DNS and name resolution.</div>
</address>
