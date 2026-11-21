---
title: "Installing vCenter Update Manager fails with the Error Code 25085"
pubDate: 2014-07-10
description: "Scenario While re-configuring (can also be during re-installing or fresh installation) VMWare Update Manager fails with the following error: Error 25085. Setup failed to register VMware vSphere Update Manager extension to VMware vCenter Server: <vCenter server IP address or FQDN>"
category: "Enterprise Virtualization"
tags: ["vSphere 5"]
draft: false
---

<address><strong>Scenario</strong></address>
<address>While re-configuring (can also be during re-installing or fresh installation) VMWare Update Manager fails with the following error:</address>
<address>Error 25085. Setup failed to register VMware vSphere Update Manager extension to VMware vCenter Server: &lt;vCenter server IP address or FQDN&gt;</address>
<address> <a href="/cloudray-blog/assets/wordpress/2014/07/vum1.png"><img loading="lazy" data-attachment-id="1815" data-permalink="/cloudray-blog/assets/wordpress/2014/07/vum1.png" data-orig-file="/cloudray-blog/assets/wordpress/2014/07/vum1.png" data-orig-size="504,381" data-comments-opened="1" data-image-title="vum1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2014/07/vum1.png" class="alignleft size-medium wp-image-1815" src="/cloudray-blog/assets/wordpress/2014/07/vum1.png" alt="vum1" width="300" height="226" srcset="/cloudray-blog/assets/wordpress/2014/07/vum1.png 300w, /cloudray-blog/assets/wordpress/2014/07/vum1.png 150w, /cloudray-blog/assets/wordpress/2014/07/vum1.png 504w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<address> </address>
<address> <strong>Cause</strong></address>
<address>The username (vsphere.local\administrator) used in the previous screen to configure update manager did not had sufficient permission. The log will indicate (%temp%) C:\Users\pushpal.ray\AppData\Local\Temp\2:</address>
<address> </address>
<address>VMware Update Manager-build-1302474: 05/16/14 16:33:47 Found &#8220;C:\Program Files (x86)\VMware\Infrastructure\Update Manager\vciInstallUtils.exe&#8221;<br />
VMware Update Manager-build-1302474: 05/16/14 16:33:53 Process returned 102<br />
VMware Update Manager-build-1302474: 05/16/14 16:33:53 Error:: VC User Name &amp; Password entered is wrong<br />
VMware Update Manager-build-1302474: 05/16/14 16:33:53 INFO: VUM unregisteration from VC failed<br />
VMware Update Manager-build-1302474: 05/16/14 16:33:53 &#8212;&#8212;&#8212;- End Logging&#8212;&#8212;&#8212;-</address>
<address> </address>
<address><strong>Resolution</strong></address>
<address>This issue occurs if the user account that you use to install Update Manager does not have the Register Extension privilege assigned in vCenter Server. Click OK on the error window, then click Back. Add Register Extension role to the vsphere.local\Administrator and then rerun UM. As per the VMware KB <a href="http://kb.vmware.com/selfservice/microsites/search.do?language=en_US&amp;cmd=displayKC&amp;externalId=1036055" target="_blank">1036055 </a> : </address>
<address>To resolve this issue, ensure that the Register Extension privilege is assigned to the user account that you use to install Update Manager.</address>
<address> </address>
<address>To add the Register Extension  privilege to the user account:</address>
<address>Open the vSphere Client connection to vCenter Server.<br />
Click Home.<br />
Under the Administration section, click Roles.<br />
Right-click the role assigned to the user account and click Edit Role.<br />
Expand the Extension privilege.<br />
Select the Register Extension privilege.<br />
Click OK.</address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
