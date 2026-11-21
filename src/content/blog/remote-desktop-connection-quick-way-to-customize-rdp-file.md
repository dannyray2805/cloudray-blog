---
title: "Remote Desktop Connection: quick way to customize RDP file"
pubDate: 2013-08-03
description: "Scenario While working on my latest POC- where in I had to open RDP connection on mobile platform, I came across a stage where my lab environment was not reachable from outside network. The issue was FQDN to IP address resolution failure. To add more, my lab is in isolated networ"
category: "Enterprise Virtualization"
tags: ["microsoft RDP","microsoft windows server 2012","Microsoft Hyper-V","Windows Server 2012"]
draft: false
---

<address><strong>Scenario</strong></address>
<address>While working on my latest POC- where in I had to open RDP connection on mobile platform, I came across a stage where my lab environment was not reachable from outside network. The issue was FQDN to IP address resolution failure. To add more, my lab is in isolated network and using public IP is restricted. So to mitigate this issue I found a route to overcome this scenario &#8211; create custom RDP files that can point to the IP address of my environment instead of the hostname. After looking around in the internet on how to customize RDP files, I was able to achieve what I needed. Reference: Article ID: <a title="Article ID" href="http://support.microsoft.com/kb/941641" target="_blank">941641 </a></address>
<address> </address>
<address>Following were my objectives to automate the RDP connection:</address>
<address>Change the server hostname (FQDN) to IP address</address>
<address>Save credentials (Username/password) so to avoid being prompted</address>
<address>Disable server certificate error warning &#8220;The identity of the remote computer cannot be verified. Do you want to connect anyway?&#8221;</address>
<address><strong>Workaround</strong>:</address>
<address>1) To achieve this, go to run &gt; type mstsc.exe and hit enter</address>
<address>2) Once the dialogue window is open, under General tab, fill in the Computer, username fields.</address>
<address>3) Check mark Allow me to save credentials</address>
<address>4) Under Advanced tab &gt; server authentication, from the If server authentication fails drop down, select Connect and don&#8217;t warn me</address>
<address>5) Return to the General tab, click on Save As&#8230; button</address>
<address>6) Now open the Default.rdp file using notepad</address>
<address>7) Verify and enter the values for the following options:</address>
<pre>full address:s:&lt;FQDN or IP address&gt; 
username:s:&lt;domain\username&gt;
password 51:b:&lt;copy-paste the encrypt value using a password encrypt/decrypt tool&gt;</pre>
<address><strong>Note</strong>: You may use various password encryption tool available in the internet. But use it at your own risk.</address>
<address>Add the below line or Change the authentication level to 0 so that the line becomes the following:</p>
<pre>authentication level:i:0 (If set to 0 RDP does not check for server authentication)</pre>
</address>
<address>Sample of an RDP file looks something like this:</address>
<pre>redirectclipboard:i:1
redirectprinters:i:1
redirectcomports:i:0
redirectsmartcards:i:1
devicestoredirect:s:*
drivestoredirect:s:*
redirectdrives:i:1
session bpp:i:32
prompt for credentials on client:i:1
span monitors:i:1
use multimon:i:1
remoteapplicationmode:i:1
server port:i:3389
allow font smoothing:i:1
promptcredentialonce:i:0
videoplaybackmode:i:1
audiocapturemode:i:1
gatewayusagemethod:i:0
gatewayprofileusagemethod:i:1
gatewaycredentialssource:i:0
full address:s:10.00.00.00
alternate shell:s:||POWERPNT
remoteapplicationprogram:s:||POWERPNT
remoteapplicationname:s:Microsoft PowerPoint 2010
remoteapplicationcmdline:s:
workspace id:s:domain.example.com
use redirection server name:i:1
loadbalanceinfo:s:tsv://MS Terminal Services Plugin.1.QuickSessionCollection
username:s:DOMAIN\user1
password 51:b: EWEWEW089890898f9d7f9d7f98d7f9898f
authentication level:i:0</pre>
