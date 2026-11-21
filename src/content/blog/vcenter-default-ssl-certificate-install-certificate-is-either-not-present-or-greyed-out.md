---
title: "vCenter default SSL certificate : Install Certificate is either not present or greyed out"
pubDate: 2013-04-30
description: "Scenario When you try to import the vCenter Server default SSL certificate into the physical store of the XenDesktop Controller machine, you may find the ‘Install Certificate’ button either not present in the View Certificate window or is greyed out. Cause This happens if you’ve "
category: "Enterprise Virtualization"
tags: ["vSphere 5","XenDesktop","Excalibur","vSphere"]
draft: false
---

<address><strong>Scenario</strong></address>
<address><strong></strong>When you try to import the vCenter Server default SSL certificate into the physical store of the XenDesktop Controller machine, you may find the &#8216;Install Certificate&#8217; button either not present in the View Certificate window or is greyed out.</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/04/vc52.png"><img loading="lazy" class=" wp-image alignleft" id="i-1250" alt="Image" src="/cloudray-blog/assets/wordpress/2013/04/vc52.png" width="316" height="394" srcset="/cloudray-blog/assets/wordpress/2013/04/vc52.png 316w, /cloudray-blog/assets/wordpress/2013/04/vc52.png 121w, /cloudray-blog/assets/wordpress/2013/04/vc52.png 241w, /cloudray-blog/assets/wordpress/2013/04/vc52.png 405w" sizes="auto, (max-width: 316px) 100vw, 316px" /></a></address>
<address><strong>Cause</strong></address>
<p>This happens if you&#8217;ve not added/assigned the administrator role for the domain admins group or user to the vCenter server. OR if one of the machine (either vCenter Server or XenDesktop controller) is not in domain.</p>
<p><strong>Workaround</strong></p>
<p>Login to the vCenter Server using vSphere client and add the domain user who you want to give admin privileges to vCenter. Once done, you need to login to the XenDesktop Controller using the same user (subject to this user should also be an admin on the XenDesktop controller machine) as well.</p>
