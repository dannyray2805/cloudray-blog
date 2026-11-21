---
title: "VMware View 5.1 error: This desktop currently has no desktop sources available"
pubDate: 2013-01-24
description: "Scenario You may come across the below errors while trying to a view desktop using view client. The errors can be appearing on different screens while navigating in View Administrator, windows event log in connection server or on your client device. Error 1 : When you clicked on "
category: "Desktop Virtualization"
tags: ["VMware View"]
draft: false
---

<address><strong>Scenario</strong></address>
<address>You may come across the below errors while trying to a view desktop using view client. The errors can be appearing on different screens while navigating in View Administrator, windows event log in connection server or on your client device.</address>
<address> </address>
<address><strong>Error 1 : </strong>When you clicked on your pool &#8220;The datastores used for the pool are low on disk space&#8221;</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/01/v1.png"><img loading="lazy" data-attachment-id="353" data-permalink="/cloudray-blog/assets/wordpress/2013/01/v1.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/01/v1.png" data-orig-size="422,325" data-comments-opened="1" data-image-title="v1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/01/v1.png" class=" wp-image-353 " title="Error1" alt="v1" src="/cloudray-blog/assets/wordpress/2013/01/v1.png" width="240" height="185" srcset="/cloudray-blog/assets/wordpress/2013/01/v1.png 300w, /cloudray-blog/assets/wordpress/2013/01/v1.png 240w, /cloudray-blog/assets/wordpress/2013/01/v1.png 150w, /cloudray-blog/assets/wordpress/2013/01/v1.png 422w" sizes="auto, (max-width: 240px) 100vw, 240px" /></a></address>
<address> </address>
<address> </address>
<address><strong>Error 2</strong> : This message appears when you hit the connect button in your view client window &#8220;This desktop currently has no desktop sources available..&#8221;</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/01/v2.png"><img loading="lazy" data-attachment-id="354" data-permalink="/cloudray-blog/assets/wordpress/2013/01/v2.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/01/v2.png" data-orig-size="578,232" data-comments-opened="1" data-image-title="v2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/01/v2.png" class="alignleft size-medium wp-image-354" alt="v2" src="/cloudray-blog/assets/wordpress/2013/01/v2.png" width="300" height="120" srcset="/cloudray-blog/assets/wordpress/2013/01/v2.png 300w, /cloudray-blog/assets/wordpress/2013/01/v2.png 150w, /cloudray-blog/assets/wordpress/2013/01/v2.png 578w" sizes="auto, (max-width: 300px) 100vw, 300px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>While Error no. 1 can be misleading (because the datastore is not full and has lot of free space) and Error no. 2 is very generic as this error can appear on various scenarios.</address>
<address> </address>
<address><strong>Cause</strong></address>
<address>On View Administrator side, when you go to Pools &gt; it gives a message &#8220;the datastores used for the pool are low on disk space&#8221;. This is because I changed the datastore name in vCenter to match the standard nomenclature in my lab env. Which resulted in these errors on the View side.</address>
<address> </address>
<address><strong>Lesson learnt (precaution)</strong></address>
<address>Never make any changes on the vCenter side without taking appropriate measures on the View side. View is very sensitive to the vCenter environment changes on which it is hosted.</address>
