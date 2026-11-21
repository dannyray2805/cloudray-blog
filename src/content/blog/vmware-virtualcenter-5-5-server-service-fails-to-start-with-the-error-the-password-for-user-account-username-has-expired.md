---
title: "VMware VirtualCenter 5.5 Server service fails to start with the error: The password for user account ‘username’ has expired"
pubDate: 2014-03-30
description: "Thought this may come handy for people who are planning for either an upgrade or migration from older version of vSphere to the latest 5.5, so sharing this scenario: Scenario When you try to connect to vCenter using the vsphere client, you get the following: Cause The vCenter Ser"
category: "Enterprise Virtualization"
tags: ["vSphere 5","vSphere"]
draft: false
---

<p style="text-align:justify;">Thought this may come handy for people who are planning for either an upgrade or migration from older version of vSphere to the latest 5.5, so sharing this scenario:</p>
<p style="text-align:justify;"><strong>Scenario</strong></p>
<p style="text-align:justify;">When you try to connect to vCenter using the vsphere client, you get the following:</p>
<p style="text-align:justify;"><a href="/cloudray-blog/assets/wordpress/2014/03/vc1.png"><img loading="lazy" width="406" height="500" id="i-1758" class="size-full wp-image" src="/cloudray-blog/assets/wordpress/2014/03/vc1.png" alt="Image" srcset="/cloudray-blog/assets/wordpress/2014/03/vc1.png 406w, /cloudray-blog/assets/wordpress/2014/03/vc1.png 122w, /cloudray-blog/assets/wordpress/2014/03/vc1.png 243w, /cloudray-blog/assets/wordpress/2014/03/vc1.png 416w" sizes="auto, (max-width: 406px) 100vw, 406px" /></a></p>
<p style="text-align:justify;"><strong>Cause</strong></p>
<p style="text-align:justify;">The vCenter Server service is not running and will not start after the default restart attempts due to the vcenter_user account password has expired. In your vCenter Server, you may notice the following error in windows event viewer &gt; Application logs:</p>
<p style="text-align:justify;"><strong>Note</strong>: You can find the error logs in the vpxd.log as well.</p>
<p style="text-align:justify;"><a href="/cloudray-blog/assets/wordpress/2014/03/vc2.png"><img loading="lazy" width="630" height="482" id="i-1764" class="size-full wp-image" src="/cloudray-blog/assets/wordpress/2014/03/vc2.png" alt="Image" srcset="/cloudray-blog/assets/wordpress/2014/03/vc2.png 630w, /cloudray-blog/assets/wordpress/2014/03/vc2.png 150w, /cloudray-blog/assets/wordpress/2014/03/vc2.png 300w, /cloudray-blog/assets/wordpress/2014/03/vc2.png 640w" sizes="auto, (max-width: 630px) 100vw, 630px" /></a></p>
<p style="text-align:justify;"><strong>Resolution</strong></p>
<p style="text-align:justify;">Go (RDP) to your vCenter SQL database server, launch and login to the SQL Management Studio. Follow the below steps to uncheck the option Enforce Password Expiration.</p>
<ul>
<li>Browse to <strong style="font-style:normal;">Security</strong> &gt; <strong style="font-style:normal;">Logins</strong> and select the account being used by the VirtualCenter Server service to connect to the vCenter database.</li>
</ul>
<p style="text-align:justify;"><a href="/cloudray-blog/assets/wordpress/2014/03/vc4.png"><img loading="lazy" width="306" height="310" id="i-1770" class="size-full wp-image" src="/cloudray-blog/assets/wordpress/2014/03/vc4.png" alt="Image" srcset="/cloudray-blog/assets/wordpress/2014/03/vc4.png 306w, /cloudray-blog/assets/wordpress/2014/03/vc4.png 148w, /cloudray-blog/assets/wordpress/2014/03/vc4.png 295w, /cloudray-blog/assets/wordpress/2014/03/vc4.png 316w" sizes="auto, (max-width: 306px) 100vw, 306px" /></a></p>
<ul>
<li>Right-click the account and select <strong style="font-style:normal;">Properties</strong> to view its <strong style="font-style:normal;">Login Properties</strong>.</li>
<li>Select the <strong style="font-style:normal;">General</strong> page.</li>
<li>Deselect <strong style="font-style:normal;">Enforce password expiration</strong>. The password for the account is no longer expired.</li>
</ul>
<p style="text-align:justify;"><a href="/cloudray-blog/assets/wordpress/2014/03/vc5.png"><img loading="lazy" width="613" height="288" id="i-1772" class="size-full wp-image" src="/cloudray-blog/assets/wordpress/2014/03/vc5.png" alt="Image" srcset="/cloudray-blog/assets/wordpress/2014/03/vc5.png 613w, /cloudray-blog/assets/wordpress/2014/03/vc5.png 150w, /cloudray-blog/assets/wordpress/2014/03/vc5.png 300w, /cloudray-blog/assets/wordpress/2014/03/vc5.png 623w" sizes="auto, (max-width: 613px) 100vw, 613px" /></a></p>
<ul>
<li>Exit from the SQL management utility.</li>
<li>Start the VMware VirtualCenter Server service.</li>
<li>Post correction, application log under Windows Event viewer should show the below messages:</li>
</ul>
<pre style="text-align:justify;">Login succeeded for user 'vcenter_user'. Connection made using SQL Server authentication. [CLIENT: 127.0.0.1]</pre>
<p style="text-align:justify;">Reference VMWare KB article : <a title="1012498" href="http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&amp;cmd=displayKC&amp;externalId=1012498" target="_blank">1012498</a></p>
<p style="text-align:justify;">
