---
title: "Hyper V 2012: The virtual desktop is not Sysprep generalized"
pubDate: 2013-08-01
description: "Scenario: Environment – Windows Hyper V 2012 with base image template as Windows 7. In the process of creating/deploying virtual machine from a template, you may come across the below error when you select the template in the Virtual Desktop Template wizard screen. “The virtual d"
category: "Enterprise Virtualization"
tags: ["hyperV","Microsoft Hyper-V"]
draft: false
---

<address><strong>Scenario</strong>:</address>
<address>Environment &#8211; Windows Hyper V 2012 with base image template as Windows 7.</address>
<address>In the process of creating/deploying virtual machine from a template, you may come across the below error when you select the template in the Virtual Desktop Template wizard screen.</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/08/h8.png"><img loading="lazy" data-attachment-id="1415" data-permalink="/cloudray-blog/assets/wordpress/2013/08/h8.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/08/h8.png" data-orig-size="769,559" data-comments-opened="1" data-image-title="h8" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/08/h8.png" class=" wp-image-1415 alignnone" alt="h8" src="/cloudray-blog/assets/wordpress/2013/08/h8.png" width="216" height="157" srcset="/cloudray-blog/assets/wordpress/2013/08/h8.png 300w, /cloudray-blog/assets/wordpress/2013/08/h8.png 216w, /cloudray-blog/assets/wordpress/2013/08/h8.png 432w, /cloudray-blog/assets/wordpress/2013/08/h8.png 150w" sizes="auto, (max-width: 216px) 100vw, 216px" /></a></address>
<address>&#8220;The virtual desktop is not Sysprep generalized&#8221;</address>
<address><strong style="line-height:1.5;">Cause</strong><span style="line-height:1.5;">:</span></address>
<address>This issue occurs when the base image (template) was not sysprep&#8217;ed before shutdown or turning into a template.</address>
<address><strong>Solution</strong>:</address>
<address>Power On the base image VM, login with administrative credential, follow below steps to run sysprep:</address>
<address>Go to Start &gt; Run &gt; type Powershell &gt; Hit Enter</address>
<address>On the powershell command prompt, cd (change directory) to the sysprep directory (C:\windows\System32\sysprep)</address>
<address>Type <span style="text-align:justify;line-height:1.5;">.\sysprep /generalize /oobe /shutdown and hit enter</span></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/08/h10.png"><img loading="lazy" data-attachment-id="1417" data-permalink="/cloudray-blog/assets/wordpress/2013/08/h10.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/08/h10.png" data-orig-size="560,35" data-comments-opened="1" data-image-title="h10" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/08/h10.png" class=" wp-image-1417 alignnone" alt="h10" src="/cloudray-blog/assets/wordpress/2013/08/h10.png" width="300" height="19" srcset="/cloudray-blog/assets/wordpress/2013/08/h10.png 300w, /cloudray-blog/assets/wordpress/2013/08/h10.png 150w, /cloudray-blog/assets/wordpress/2013/08/h10.png 560w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address>
<div>PS C:\&gt; cd windows<br />
PS C:\windows&gt; cd .\System32<br />
PS C:\windows\System32&gt; cd sysprep<br />
PS C:\windows\System32\sysprep&gt; .\sysprep /generalize /oobe /shutdown</div>
<div><span style="line-height:1.5;">&#8220;Sysprep is working&#8230;&#8221; window pops up and processing takes place for 3-4 minutes approx. and the VM automatically shutdown.</span></div>
<div><a href="/cloudray-blog/assets/wordpress/2013/08/h9.png"><img loading="lazy" data-attachment-id="1416" data-permalink="/cloudray-blog/assets/wordpress/2013/08/h9.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/08/h9.png" data-orig-size="247,147" data-comments-opened="1" data-image-title="h9" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/08/h9.png" class=" wp-image-1416 alignnone" alt="h9" src="/cloudray-blog/assets/wordpress/2013/08/h9.png" width="173" height="103" srcset="/cloudray-blog/assets/wordpress/2013/08/h9.png 173w, /cloudray-blog/assets/wordpress/2013/08/h9.png 150w, /cloudray-blog/assets/wordpress/2013/08/h9.png 247w" sizes="auto, (max-width: 173px) 100vw, 173px" /></a></div>
</address>
<address>Now, at this point you are ready to deploy VMs from the template!</address>
