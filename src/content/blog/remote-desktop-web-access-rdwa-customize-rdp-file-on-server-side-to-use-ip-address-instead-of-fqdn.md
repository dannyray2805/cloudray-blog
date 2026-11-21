---
title: "Remote Desktop Web Access (RDWA) : customize RDP file on server-side to use IP address instead of FQDN"
pubDate: 2013-10-18
description: "The title of this post could be ‘Remote Desktop Services – RD Web Access workaround for external access’ as well. Since I wanted to keep this blog as second in series to my previous blog, hence the title… This blog is in continuation of my previous blog ‘Remote Desktop Connection"
category: "Enterprise Virtualization"
tags: ["microsoft RDP"]
draft: false
---

<address><em>The title of this post could be &#8216;Remote Desktop Services &#8211; RD Web Access workaround for external access&#8217; as well. Since I wanted to keep this blog as second in series to my previous blog, hence the title&#8230;</em></address>
<address><span style="line-height:1.5;">This blog is in continuation of my previous blog &#8216;</span><a style="line-height:1.5;" href="/cloudray-blog/articles/remote-desktop-connection-quick-way-to-customize-rdp-file/" target="_blank">Remote Desktop Connection: quick way to customize RDP file</a><span style="line-height:1.5;">&#8216; in which I wrote quick and dirty way to customize an RDP file (.rdp) as per your requirement. Usually, when we work in our lab with AD/DNS/DHCP internally accessible, we sometimes need to run certain tests from outside/public network(internet). During those scenarios, we need to ensure the communication between various components in a setup takes place with IP address instead of host-names and/or fully qualified domain name. </span></address>
<address>Having said that, over the weekend I was testing Remote Desktop Session Host (RDSH) and Remote Desktop Virtualization Host (RDVH) aka VDI in my lab. That&#8217;s when I had to spent several hours to find a way to force the RDP file generated automatically from a click on an application or pooled desktop on the RD Web Access(RDWA) portal to use IP address instead of the RDWA hostname or FQDN.</address>
<address><strong style="line-height:1.5;">Scenario</strong></address>
<address>RDVH installed on a physical machine. RDCB+RDWA+RDSH roles/services are running on a single Virtual machine. RemoteApp programs are installed on virtual machine. And the pooled virtual desktops are provisioned on the physical machine. </address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/rdwa5.png"><img loading="lazy" data-attachment-id="1698" data-permalink="/cloudray-blog/assets/wordpress/2013/10/rdwa5.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/10/rdwa5.png" data-orig-size="642,406" data-comments-opened="1" data-image-title="rdwa5" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/10/rdwa5.png" class="alignleft size-medium wp-image-1698" alt="rdwa5" src="/cloudray-blog/assets/wordpress/2013/10/rdwa5.png" width="300" height="189" srcset="/cloudray-blog/assets/wordpress/2013/10/rdwa5.png 300w, /cloudray-blog/assets/wordpress/2013/10/rdwa5.png 600w, /cloudray-blog/assets/wordpress/2013/10/rdwa5.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a>Therefore two URLs for RD Web Access. Say if physical machine is 192.168.0.1 and virtual machine is 192.168.0.2, then the RDWeb access URLs are:</address>
<address><a href="https://192.169.0.1/RDWeb" rel="nofollow">https://192.169.0.1/RDWeb</a> (this is for VDI)</address>
<address><a href="https://192.169.0.2/RDWeb" rel="nofollow">https://192.169.0.2/RDWeb</a> (this is for RemoteApp (aka XenApp in Citrix))</address>
<address>Accessing this environment within the same lab network (192.168.x.x) worked fine, but when I tried to access it internal LAN or VPN tunnel failed to connect to the resources. When you go to <a href="https://192.168.0.1/RDWeb" rel="nofollow">https://192.168.0.1/RDWeb</a> and login using your domain credentials, next page enumerates all your resources &#8211; apps and desktops. You click on one of the resources and it pops up the typical RDP window with yellow header, click Connect and next this happens is &#8216;starting&#8230;.&#8217; and then throws the error &#8220;The remote computer could not be found&#8230;.&#8221;. Below are the events/errors that may pop up on your screen: </address>
<address><a style="line-height:1.5;" href="/cloudray-blog/assets/wordpress/2013/10/rdwa31.png"><img loading="lazy" data-attachment-id="1709" data-permalink="/cloudray-blog/assets/wordpress/2013/10/rdwa31.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/10/rdwa31.png" data-orig-size="495,323" data-comments-opened="1" data-image-title="rdwa3" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/10/rdwa31.png" class="wp-image-1709 alignleft" alt="rdwa3" src="/cloudray-blog/assets/wordpress/2013/10/rdwa31.png" width="194" height="126" srcset="/cloudray-blog/assets/wordpress/2013/10/rdwa31.png 300w, /cloudray-blog/assets/wordpress/2013/10/rdwa31.png 194w, /cloudray-blog/assets/wordpress/2013/10/rdwa31.png 388w, /cloudray-blog/assets/wordpress/2013/10/rdwa31.png 150w" sizes="auto, (max-width: 194px) 100vw, 194px" /></a></address>
<address> <a href="/cloudray-blog/assets/wordpress/2013/10/rdwa21.png"><img loading="lazy" data-attachment-id="1717" data-permalink="/cloudray-blog/assets/wordpress/2013/10/rdwa21.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/10/rdwa21.png" data-orig-size="671,404" data-comments-opened="1" data-image-title="rdwa2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/10/rdwa21.png" class="alignleft  wp-image-1717" alt="rdwa2" src="/cloudray-blog/assets/wordpress/2013/10/rdwa21.png" width="216" height="130" srcset="/cloudray-blog/assets/wordpress/2013/10/rdwa21.png 300w, /cloudray-blog/assets/wordpress/2013/10/rdwa21.png 216w, /cloudray-blog/assets/wordpress/2013/10/rdwa21.png 432w, /cloudray-blog/assets/wordpress/2013/10/rdwa21.png 150w" sizes="auto, (max-width: 216px) 100vw, 216px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address><strong>Cause</strong></address>
<address>This was because the \ file (.rdp) that is generated when clicking on the resource (app/desktop) contains the RDSH or RDVH hostnames. The hostname fails to resolve the IP address.</address>
<address><strong style="line-height:1.5;">Solution</strong></address>
<address><strong>Workaround on Client-side</strong></address>
<address><strong>Note:</strong> As noted in the host file, &#8220;This file contains the mappings of IP addresses to host names. Each entry should be kept on an individual line. The IP address should be placed in the first column followed by the corresponding host name.The IP address and the host name should be separated by at least one space. Additionally, comments (such as these) may be inserted on individual lines or following the machine name denoted by a &#8216;#&#8217; symbol&#8221;</address>
<address>The workaround on client-side (end user laptop/desktop) is to modify C:\Windows\System32\drivers\etc\hosts file to add the below entries (in this example):</address>
<address>192.168.0.1 rdvh.domain.com</address>
<address>192.168.0.2 rdsh.domain.com</address>
<address><span style="line-height:1.5;">But this needs to be done by every user who wants to test/connect to the RDS environment which becomes tedious when there are many users, can be seen as a workaround for few users(say 1-4)</span></address>
<address><strong style="line-height:1.5;">Workaround on server-side</strong></address>
<address><strong>Note</strong>: This involves registry modification hence use at your own risk. Ensure you take backup of the registry before you modify the registry</address>
<address><span style="text-decoration:underline;line-height:1.5;">Modify registry RDPFileContents value for Remote Desktops aka virtual machine-based deployments aka VDI</span></address>
<address>
<div>RDP to the RDVH server (physical with Hyper-V), open registry (run &gt; regedit) , navigate to the following location:</div>
<div>HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\WindowsNT\CurrentVersion\Terminal Server\CentralPublishedResources\PublishedFarms\&lt;VDI_Collection_pooleddesktop_name&gt;\QuickSessionCollection\&lt;VDI_Collection_pooleddesktop_name&gt;</div>
</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/rdwa7.png"><img loading="lazy" data-attachment-id="1703" data-permalink="/cloudray-blog/assets/wordpress/2013/10/rdwa7.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/10/rdwa7.png" data-orig-size="1053,523" data-comments-opened="1" data-image-title="rdwa7" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/10/rdwa7.png" class="alignleft size-medium wp-image-1703" alt="rdwa7" src="/cloudray-blog/assets/wordpress/2013/10/rdwa7.png" width="300" height="149" srcset="/cloudray-blog/assets/wordpress/2013/10/rdwa7.png 300w, /cloudray-blog/assets/wordpress/2013/10/rdwa7.png 600w, /cloudray-blog/assets/wordpress/2013/10/rdwa7.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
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
<address>Under the Pooled Desktop container, on right panel, right-click <span style="line-height:1.5;">RDPFileContents &gt; select Modify and replace the following:</span></address>
<pre>fulladdress:s:RDVH.DOMAIN.COM</pre>
<address>replace with the IP address as shown below</address>
<pre>fulladdress:s:192.168.0.1</pre>
<address>Below is the sample of a <strong>RDPFileContents </strong>post the change</address>
<pre><span style="font-size:12px;line-height:1.5;">redirectclipboard:i:1</span>redirectprinters:i:1redirectcomports:i:0redirectsmartcards:i:1devicestoredirect:s:*drivestoredirect:s:*redirectdrives:i:1session bpp:i:32prompt for credentials on client:i:1server port:i:3389allow font smoothing:i:1promptcredentialonce:i:0videoplaybackmode:i:1audiocapturemode:i:1gatewayusagemethod:i:0gatewayprofileusagemethod:i:1gatewaycredentialssource:i:0full address:s:192.168.0.1workspace id:s:RDVH.DOMAIN.COMuse redirection server name:i:1loadbalanceinfo:s:tsv://VMResource.1.iTapw7_VDIuse multimon:i:1</pre>
<address><span style="text-decoration:underline;">Modify registry CustomRDPSettings  value for RemoteApp or published applications</span></address>
<address>
<div>RDP to the RemoteApp server, open registry (run &gt; regedit) , navigate to the following location:</div>
<div>HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\WindowsNT\CurrentVersion\Terminal Server\CentralPublishedResources\PublishedFarms\QuickSessionCollection\Applications</div>
<div><a href="/cloudray-blog/assets/wordpress/2013/10/rdwa6.png"><img loading="lazy" data-attachment-id="1701" data-permalink="/cloudray-blog/assets/wordpress/2013/10/rdwa6.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/10/rdwa6.png" data-orig-size="1064,488" data-comments-opened="1" data-image-title="rdwa6" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/10/rdwa6.png" class="alignleft size-medium wp-image-1701" alt="rdwa6" src="/cloudray-blog/assets/wordpress/2013/10/rdwa6.png" width="300" height="137" srcset="/cloudray-blog/assets/wordpress/2013/10/rdwa6.png 300w, /cloudray-blog/assets/wordpress/2013/10/rdwa6.png 600w, /cloudray-blog/assets/wordpress/2013/10/rdwa6.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></div>
<div></div>
<div></div>
<div></div>
<div></div>
<div></div>
<div></div>
<div></div>
<div></div>
<div></div>
<div><span style="line-height:1.5;">Under Applications, highlight each application, on the right panel, right-click RDPFileContents &gt; select Modify and replace the following:</span></div>
<pre>fulladdress:s:RDSH.DOMAIN.COM</pre>
<div><span style="line-height:1.5;">replace with the IP address as shown below</span></div>
<pre>fulladdress:s:192.168.0.2</pre>
<div>Below is the sample of a <strong>RDPFileContents </strong>post the change</div>
<pre>redirectclipboard:i:1redirectprinters:i:1redirectcomports:i:0redirectsmartcards:i:1devicestoredirect:s:*drivestoredirect:s:*redirectdrives:i:1session bpp:i:32prompt for credentials on client:i:1spanmonitors:i:1use multimon:i:1remoteapplicationmode:i:1server port:i:3389allow font smoothing:i:1promptcredentialonce:i:0videoplaybackmode:i:1audiocapturemode:i:1gatewayusagemethod:i:0gatewayprofileusagemethod:i:1gatewaycredentialssource:i:0full address:s:192.168.0.2alternate shell:s:||Calculatorremoteapplicationprogram:s:||Calculatorremoteapplicationname:s:Calculatorremoteapplicationcmdline:s:workspace id:s:RDSH.DOMAIN.COMuse redirection server name:i:1loadbalanceinfo:s:tsv://MS TerminalServices Plugin.1.QuickSessionCollection</pre>
</address>
<address><strong> Reference </strong><strong>About Microsoft Remote Desktop Services</strong></address>
<address>Remote Desktop Services, formerly Terminal Services, is a server role in Windows Server that provides technologies that enable users to access session-based desktops, virtual machine-based desktops, or applications in the data center from both within a corporate network and from the Internet.</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/rdwa4.png"><img loading="lazy" data-attachment-id="1696" data-permalink="/cloudray-blog/assets/wordpress/2013/10/rdwa4.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/10/rdwa4.png" data-orig-size="1252,759" data-comments-opened="1" data-image-title="rdwa4" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/10/rdwa4.png" class=" wp-image-1696 alignleft" alt="rdwa4" src="/cloudray-blog/assets/wordpress/2013/10/rdwa4.png" width="300" height="181" srcset="/cloudray-blog/assets/wordpress/2013/10/rdwa4.png 300w, /cloudray-blog/assets/wordpress/2013/10/rdwa4.png 600w, /cloudray-blog/assets/wordpress/2013/10/rdwa4.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address>This <a title="Remote Desktop Services in Windows Server 2012, Step-by-Step Guides" href="http://blog.concurrency.com/infrastructure/remote-desktop-services-in-windows-server-2012-step-by-step-guides/" target="_blank">blog </a>has really helped me in my lab work. Kudos to <a title="Shannon Fritz's LinkedIn account" href="http://www.linkedin.com/in/shannonfritz" target="_blank">Shannon Fritz</a> ! I would recommend you to read before you try out your POC on RDS deployment. As stated in his blog:</address>
<address>&#8220;There are three fundamental roles to an RDS deployment:</address>
<address><strong>RDCB</strong> – Remote Desktop Connection Broker. This is the “hub” of the RDS environment. It ensures that all user connections that are established to the various Session Hosts are maintained through disconnects and reconnects and play a key role in simplifying the single sign on experience </address>
<address><strong>RDWA</strong> – Remote Desktop Web Access. A web site that simply hosts the list of available resources that can be reached through RDS. It also hosts an RSS feed that can be used in various places. </address>
<address><strong>RDSH</strong> – Remote Desktop Session Host. The server that actually runs the user processes. This is what people sometimes refer to as a Terminal Server, although that term has officially been depreciated. When a user runs a RemoteApp or connects to a Desktop, it’s running on a Session Host.</address>
<address> </address>
<address>In addition to those three, there are a couple other roles that you can deploy to add more functionality:</address>
<address><strong>RDGW</strong> – Remote Desktop Gateway. Another web site that is actually used as a way of tunneling RDP traffic over HTTPS to allow users who are outside the corporate network to gain access to internal resources. I usually like to co-locate this role on the RDWA server, and I end up referring to RDGW as the “Gateway and Web server”. </address>
<address><strong>RDVH</strong> – Remote Desktop Virtualization Host. A new role for Windows Server 2012, this is a physical server running Hyper-V and is used to deploy and manage Virtual Machines for VDI. </address>
<address><strong>RDLI</strong> – Remote Desktop Licensing. Installing RDS will give you 120 days to try it out, but if you decide to keep it you’ll need to get licensing from Microsoft, and the license key gets installed on the RDLI server. I usually like to co-locate this role on the RDCB. </address>
<address>Many of these roles can be co-located so you can have one server operating many of the roles, or you can deploy a new server for each one.  The only role that requires a physical server is the RDVH because that is a Hyper-V Host.&#8221;</address>
<address> </address>
