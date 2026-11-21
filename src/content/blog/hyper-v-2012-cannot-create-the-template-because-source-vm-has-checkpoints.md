---
title: "Hyper V 2012 : cannot create the template because source vm has checkpoints"
pubDate: 2013-07-31
description: "Scenario Cloning a virtual machine in Hyper-V 2012 environment may throw the following error: Cannot create the template because source virtual machine has checkpoints. This feature is not supported for virtual machines that are deployed on hosts running windows Hyper-V. Delete a"
category: "Enterprise Virtualization"
tags: ["hyperV","Microsoft Hyper-V"]
draft: false
---

<address><strong>Scenario</strong></address>
<address>Cloning a virtual machine in Hyper-V 2012 environment may throw the following error:</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/07/h1.png"><img loading="lazy" class="wp-image alignnone" id="i-1388" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/h1.png" width="133" height="59" srcset="/cloudray-blog/assets/wordpress/2013/07/h1.png 133w, /cloudray-blog/assets/wordpress/2013/07/h1.png 266w, /cloudray-blog/assets/wordpress/2013/07/h1.png 150w" sizes="auto, (max-width: 133px) 100vw, 133px" /></a></address>
<address>Cannot create the template because source virtual machine has checkpoints. This feature is not supported for virtual machines that are deployed on hosts running windows Hyper-V. Delete all checkpoints for the source virtual machine and then try the operation again.</address>
<address>ID: 10651</address>
<address><strong>Cause</strong>:</address>
<address>Because the virtual machine or template contain snapshot(s). To clone a VM/template, it should not have any snapshot.</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/07/h2.png"><img loading="lazy" class="wp-image alignnone" id="i-1390" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/h2.png" width="164" height="57" srcset="/cloudray-blog/assets/wordpress/2013/07/h2.png 164w, /cloudray-blog/assets/wordpress/2013/07/h2.png 328w, /cloudray-blog/assets/wordpress/2013/07/h2.png 150w, /cloudray-blog/assets/wordpress/2013/07/h2.png 300w" sizes="auto, (max-width: 164px) 100vw, 164px" /></a></address>
<address><strong>Solution</strong>:</address>
<address>The resolution is mentioned in the error message. Delete all checkpoints for the source virtual machine. Below are the steps to delete checkpoints:</address>
<address><em><strong>NOTE</strong></em>: Checkpoints is the Microsoft terminology for snapshots (VMware/Citrix)</address>
<address>Make sure you are under VMs and Services view (sub-tree)</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/07/h3.png"><img loading="lazy" class="wp-image alignnone" id="i-1395" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/h3.png" width="191" height="65" srcset="/cloudray-blog/assets/wordpress/2013/07/h3.png 191w, /cloudray-blog/assets/wordpress/2013/07/h3.png 382w, /cloudray-blog/assets/wordpress/2013/07/h3.png 150w, /cloudray-blog/assets/wordpress/2013/07/h3.png 300w" sizes="auto, (max-width: 191px) 100vw, 191px" /></a></address>
<address>Expand All Hosts folder and Highlight the VM or Template</address>
<address>Either right-click the VM and select Manage Checkpoints OR click on Manage Check points from the SCVMM toolbar.</address>
<address>Highlight the checkpoint(s) and click on Delete</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/07/h4.png"><img loading="lazy" class="wp-image alignnone" id="i-1398" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/h4.png" width="164" height="122" srcset="/cloudray-blog/assets/wordpress/2013/07/h4.png 164w, /cloudray-blog/assets/wordpress/2013/07/h4.png 328w, /cloudray-blog/assets/wordpress/2013/07/h4.png 150w, /cloudray-blog/assets/wordpress/2013/07/h4.png 300w" sizes="auto, (max-width: 164px) 100vw, 164px" /></a></address>
<address>This operation may take anywhere between 30 seconds to a minute depending on the size of the disk.</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/07/h5.png"><img loading="lazy" class="wp-image alignnone" id="i-1399" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/h5.png" width="164" height="121" srcset="/cloudray-blog/assets/wordpress/2013/07/h5.png 164w, /cloudray-blog/assets/wordpress/2013/07/h5.png 328w, /cloudray-blog/assets/wordpress/2013/07/h5.png 150w, /cloudray-blog/assets/wordpress/2013/07/h5.png 300w" sizes="auto, (max-width: 164px) 100vw, 164px" /></a></address>
<address>Once checkpoint deletion process is complete. Click OK.</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/07/h6.png"><img loading="lazy" class="wp-image alignnone" id="i-1401" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/h6.png" width="164" height="122" srcset="/cloudray-blog/assets/wordpress/2013/07/h6.png 164w, /cloudray-blog/assets/wordpress/2013/07/h6.png 328w, /cloudray-blog/assets/wordpress/2013/07/h6.png 150w, /cloudray-blog/assets/wordpress/2013/07/h6.png 300w" sizes="auto, (max-width: 164px) 100vw, 164px" /></a></address>
<address>Retry Clone operation of the VM/template. It should work!</address>
