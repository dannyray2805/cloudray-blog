---
title: "How to: Enable VMware vSphere Web Client"
pubDate: 2013-10-08
description: "What is and Why you need vSphere Web Client The VMware vSphere Web Client installs the Web Client server, which allows you to connect, via web browser, to an ESXi host through vCenter Server. With vSphere 5.5, web client is a mandatory component in the vSphere Simple Install opti"
category: "Enterprise Virtualization"
tags: ["vSphere 5","vSphere"]
draft: false
---

<address><span style="text-decoration:underline;"><strong>What is and Why you need vSphere Web Client</strong></span></address>
<address>The VMware vSphere Web Client installs the Web Client server, which allows you to connect, via web browser, to an ESXi host through vCenter Server. With vSphere 5.5, web client is a mandatory component in the vSphere Simple Install option, unlike in vSphere 5.1 where it was not part of Simple Install and was optional.</address>
<address><span style="text-decoration:underline;"><strong>Environment</strong></span></address>
<address>VMware vSphere 5.1</address>
<address><span style="text-decoration:underline;"><strong>Pre-requisites</strong></span></address>
<address>vCenter Single Sign On (either install as a standalone or opt for VMware vCenter Simple Install from the VMware vCenter Installer GUI. Ensure vCenter Single Sign On is installed in the environment and keep the admin@system-domain password handy. It is mandatory to enter the SSO password during web client setup.</address>
<address><span style="text-decoration:underline;"><strong>Install VMware Web Client</strong></span></address>
<address>Right-click autorun.exe in the VMware vCenter Installer directory</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/wc11.png"><img loading="lazy" width="487" height="377" class="size-full wp-image" id="i-1640" alt="Image" src="/cloudray-blog/assets/wordpress/2013/10/wc11.png" srcset="/cloudray-blog/assets/wordpress/2013/10/wc11.png 487w, /cloudray-blog/assets/wordpress/2013/10/wc11.png 974w, /cloudray-blog/assets/wordpress/2013/10/wc11.png 150w, /cloudray-blog/assets/wordpress/2013/10/wc11.png 300w, /cloudray-blog/assets/wordpress/2013/10/wc11.png 768w" sizes="auto, (max-width: 487px) 100vw, 487px" /></a></address>
<address>Click VMware vSphere Web Client and follow the wizards to complete installation.</address>
<address><strong>Note</strong></address>
<address>For POC, you may install web client in vCenter server machine.</address>
<address>Login to vCenter using vSphere Client. Highlight vCenter, go to Permissions tab. Right-click &gt; Add permissions &gt; click Add</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/wc2.png"><img loading="lazy" width="487" height="364" class="size-full wp-image" id="i-1619" alt="Image" src="/cloudray-blog/assets/wordpress/2013/10/wc2.png" srcset="/cloudray-blog/assets/wordpress/2013/10/wc2.png 487w, /cloudray-blog/assets/wordpress/2013/10/wc2.png 974w, /cloudray-blog/assets/wordpress/2013/10/wc2.png 150w, /cloudray-blog/assets/wordpress/2013/10/wc2.png 300w, /cloudray-blog/assets/wordpress/2013/10/wc2.png 768w" sizes="auto, (max-width: 487px) 100vw, 487px" /></a></address>
<address> </address>
<address>Select <strong>SYSTEM-DOMAIN</strong> from drop-down. Select &amp; double-click <strong>admin<em>.</em></strong> Click <strong>OK</strong></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/wc3.png"><img loading="lazy" width="487" height="456" class="size-full wp-image" id="i-1623" alt="Image" src="/cloudray-blog/assets/wordpress/2013/10/wc3.png" srcset="/cloudray-blog/assets/wordpress/2013/10/wc3.png 487w, /cloudray-blog/assets/wordpress/2013/10/wc3.png 150w, /cloudray-blog/assets/wordpress/2013/10/wc3.png 300w, /cloudray-blog/assets/wordpress/2013/10/wc3.png 499w" sizes="auto, (max-width: 487px) 100vw, 487px" /></a></address>
<address><strong>SYSTEM-DOMAIN\admin </strong>added to vCenter with <strong>Administrator</strong> ROLE privilege</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/wc4.png"><img loading="lazy" width="487" height="109" class="size-full wp-image" id="i-1625" alt="Image" src="/cloudray-blog/assets/wordpress/2013/10/wc4.png" srcset="/cloudray-blog/assets/wordpress/2013/10/wc4.png 487w, /cloudray-blog/assets/wordpress/2013/10/wc4.png 150w, /cloudray-blog/assets/wordpress/2013/10/wc4.png 300w, /cloudray-blog/assets/wordpress/2013/10/wc4.png 574w" sizes="auto, (max-width: 487px) 100vw, 487px" /></a></address>
<address><strong>Note: </strong>Alternate way is to use windows domain credentials to authenticate to web client, which requires you to download/install the vCenter Integration plugin to login using windows domain credentials. Download is available on the web client logon page.</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/wc5.png"><img loading="lazy" width="487" height="254" class="size-full wp-image" id="i-1627" alt="Image" src="/cloudray-blog/assets/wordpress/2013/10/wc5.png" srcset="/cloudray-blog/assets/wordpress/2013/10/wc5.png 487w, /cloudray-blog/assets/wordpress/2013/10/wc5.png 974w, /cloudray-blog/assets/wordpress/2013/10/wc5.png 150w, /cloudray-blog/assets/wordpress/2013/10/wc5.png 300w, /cloudray-blog/assets/wordpress/2013/10/wc5.png 768w" sizes="auto, (max-width: 487px) 100vw, 487px" /></a></address>
<address> </address>
<address>To connect to Web Client, go to:</address>
<pre><i>https://&lt;SSO/vCenter Server FQDN or IP&gt;:9443/vsphere-client/</i></pre>
<address><i></i>Login using one of the ways:</address>
<address>SYSTEM-DOMAIN\admin </address>
<address><strong>OR</strong></address>
<address>Windows domain credentials</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/wc6.png"><img loading="lazy" width="487" height="265" class="size-full wp-image" id="i-1630" alt="Image" src="/cloudray-blog/assets/wordpress/2013/10/wc6.png" srcset="/cloudray-blog/assets/wordpress/2013/10/wc6.png 487w, /cloudray-blog/assets/wordpress/2013/10/wc6.png 974w, /cloudray-blog/assets/wordpress/2013/10/wc6.png 150w, /cloudray-blog/assets/wordpress/2013/10/wc6.png 300w, /cloudray-blog/assets/wordpress/2013/10/wc6.png 768w" sizes="auto, (max-width: 487px) 100vw, 487px" /></a></address>
<address> </address>
<address>In Web Client, the left hand panel shows the vCenter Inventory tree. Navigate through the objects for the administrative  tasks.</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/wc7.png"><img loading="lazy" width="230" height="499" class="size-full wp-image" id="i-1633" alt="Image" src="/cloudray-blog/assets/wordpress/2013/10/wc7.png" srcset="/cloudray-blog/assets/wordpress/2013/10/wc7.png 230w, /cloudray-blog/assets/wordpress/2013/10/wc7.png 69w, /cloudray-blog/assets/wordpress/2013/10/wc7.png 240w" sizes="auto, (max-width: 230px) 100vw, 230px" /></a></address>
<address> </address>
<address>Going forward and with vSphere 5.5 is out, vSphere Web Client is the way to go! Be it Virtual SAN (VSAN), Virtual Shared Graphics Acceleration (vSGA), Virtual Direct Graphics Acceleration (vDGA), StorageDRS/Datastore Cluster related administrative tasks, this comes handy and a MUST for admins!</address>
<address><strong><em>***On a side note***</em></strong></address>
<address>
<address><span style="text-decoration:underline;"><strong>Scenario when Web Client either not installed or when it is not accessed from web browser after it has been installed</strong></span></address>
<address>When you open vCenter server address in a web browser, click on Log in to vSphere Web Client, you get the following error message: (screenshots below for reference)</address>
<address><span style="color:#ff0000;">In order for this direct link to work, you must first log in to the vSphere Web Client at least once from <a href="https://">https://</a>{webclient-host}:{webclient-https-port}.</span></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/wc91.png"><img loading="lazy" width="487" height="229" id="i-1649" alt="Image" src="/cloudray-blog/assets/wordpress/2013/10/wc91.png" srcset="/cloudray-blog/assets/wordpress/2013/10/wc91.png 487w, /cloudray-blog/assets/wordpress/2013/10/wc91.png 974w, /cloudray-blog/assets/wordpress/2013/10/wc91.png 150w, /cloudray-blog/assets/wordpress/2013/10/wc91.png 300w, /cloudray-blog/assets/wordpress/2013/10/wc91.png 768w" sizes="auto, (max-width: 487px) 100vw, 487px" /></a></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/10/wc8.png"><img loading="lazy" width="487" height="299" id="i-1647" alt="Image" src="/cloudray-blog/assets/wordpress/2013/10/wc8.png" srcset="/cloudray-blog/assets/wordpress/2013/10/wc8.png 487w, /cloudray-blog/assets/wordpress/2013/10/wc8.png 974w, /cloudray-blog/assets/wordpress/2013/10/wc8.png 150w, /cloudray-blog/assets/wordpress/2013/10/wc8.png 300w, /cloudray-blog/assets/wordpress/2013/10/wc8.png 768w" sizes="auto, (max-width: 487px) 100vw, 487px" /></a></address>
</address>
