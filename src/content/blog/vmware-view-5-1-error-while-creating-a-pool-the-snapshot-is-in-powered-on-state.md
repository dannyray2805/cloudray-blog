---
title: "VMware View 5.1 error while creating a pool: the snapshot is in powered-on state"
pubDate: 2013-01-24
description: "Scenario While adding/configuring a pool in View Administrator, you may come across this situation wherein you get an error “the snapshot is in powered-on state”. This message will appear when you browse to get the snapshot of the master image at the ‘vCenter Settings’ screen of "
category: "Desktop Virtualization"
tags: ["VMware View","Enterprise Virtualization"]
draft: false
---

<address><strong>Scenario</strong></address>
<address><span style="font-size:12px;">While adding/configuring a pool in View Administrator, you may come across this situation wherein you get an error &#8220;the snapshot is in powered-on state&#8221;. This message will appear when you browse to get the snapshot of the master image at the &#8216;vCenter Settings&#8217; screen of the pool creation wizard. It will not allow to open the snapshot file.</span></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/01/v6.png"><img loading="lazy" class="wp-image alignleft" id="i-397" alt="Image" src="/cloudray-blog/assets/wordpress/2013/01/v6.png" width="390" height="233" srcset="/cloudray-blog/assets/wordpress/2013/01/v6.png 390w, /cloudray-blog/assets/wordpress/2013/01/v6.png 780w, /cloudray-blog/assets/wordpress/2013/01/v6.png 150w, /cloudray-blog/assets/wordpress/2013/01/v6.png 300w, /cloudray-blog/assets/wordpress/2013/01/v6.png 768w" sizes="auto, (max-width: 390px) 100vw, 390px" /></a></address>
<address>It will also show you more information around this error such as:</address>
<address>&#8220;Can&#8217;t determine the hardware version&#8221;</address>
<address>&#8220;The snapshot is in powered-on state&#8221;</address>
<address>&#8220;The snapshot is hardware version 7 and vSphere mode is not enabled for the pool&#8221; </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address><strong>Cause/Solution</strong></address>
<address><strong></strong>The snapshot was taken when the master image VM was in powered-on state. Snapshot for view must be taken after powering off the master image VM. Else the snapshot will not be detected by View. </address>
<address><strong>Differences when this happens</strong></address>
<address>From vCenter, to verify the detect the problem you can see that the snapshot icon under Snapshot Manager of the master image will have a green power on icon status rather than an offline or powered off icon. Below is the screenshots for reference:</address>
<address class="wp-caption alignleft" style="width:173px;"><a href="/cloudray-blog/assets/wordpress/2013/01/v8.png"><img loading="lazy" class="size-full wp-image " id="i-402" alt="Image" src="/cloudray-blog/assets/wordpress/2013/01/v8.png" width="163" height="87" srcset="/cloudray-blog/assets/wordpress/2013/01/v8.png 163w, /cloudray-blog/assets/wordpress/2013/01/v8.png 150w, /cloudray-blog/assets/wordpress/2013/01/v8.png 173w" sizes="auto, (max-width: 163px) 100vw, 163px" /></a>If you see snapshot icon is not green, which means it has been taken when the VM was in powered-off state.</address>
<address class="wp-caption alignleft" style="width:173px;"><a href="/cloudray-blog/assets/wordpress/2013/01/v9.png"><img loading="lazy" class="wp-image " id="i-403" alt="Image" src="/cloudray-blog/assets/wordpress/2013/01/v9.png" width="163" height="84" srcset="/cloudray-blog/assets/wordpress/2013/01/v9.png 163w, /cloudray-blog/assets/wordpress/2013/01/v9.png 150w, /cloudray-blog/assets/wordpress/2013/01/v9.png 191w" sizes="auto, (max-width: 163px) 100vw, 163px" /></a>If you see snapshot icon is in green, which means it has been taken when the VM was in powered-on state.</address>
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
<address> </address>
<address> </address>
<address><strong>Before correction                                                           <strong><strong>After correction</strong></strong>                                                        </strong></address>
<address class="wp-caption alignleft" style="width:260px;"><a href="/cloudray-blog/assets/wordpress/2013/01/v7.png"><img loading="lazy" class="wp-image    " id="i-392" alt="Image" src="/cloudray-blog/assets/wordpress/2013/01/v7.png" width="250" height="149" srcset="/cloudray-blog/assets/wordpress/2013/01/v7.png 250w, /cloudray-blog/assets/wordpress/2013/01/v7.png 500w, /cloudray-blog/assets/wordpress/2013/01/v7.png 150w, /cloudray-blog/assets/wordpress/2013/01/v7.png 300w" sizes="auto, (max-width: 250px) 100vw, 250px" /></a>If the snapshot is not correctly taken then the OK button will be greyed out.</address>
<address class="wp-caption alignleft" style="width:260px;"><a href="/cloudray-blog/assets/wordpress/2013/01/v10.png"><img loading="lazy" class=" wp-image    " id="i-395" alt="Image" src="/cloudray-blog/assets/wordpress/2013/01/v10.png" width="250" height="163" srcset="/cloudray-blog/assets/wordpress/2013/01/v10.png 250w, /cloudray-blog/assets/wordpress/2013/01/v10.png 500w, /cloudray-blog/assets/wordpress/2013/01/v10.png 150w, /cloudray-blog/assets/wordpress/2013/01/v10.png 300w" sizes="auto, (max-width: 250px) 100vw, 250px" /></a>If the snapshot is correctly taken then the OK button will be enabled and allow the wizard to next options.</address>
