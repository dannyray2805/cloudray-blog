---
title: "Xendesktop 7.5 – delivery controller and other options grayed out (disabled) in the installer GUI"
pubDate: 2014-07-09
description: "Originally posted on cloudray : Scenario Recently, when I was trying out the fresh & shiny 7.5 version of Xendesktop, I stumbled on this very basic yet worth highlighting moment, to avoid unnecessary troubleshooting and for a faster POC (especially for first-timers / beginners). "
category: "Enterprise Virtualization"
tags: ["XenDesktop"]
draft: false
---

<div class="wpcom-reblog-snapshot"> <div class="reblog-post"><p class="reblog-from"><img alt='cloudray&#039;s avatar' src='https://0.gravatar.com/avatar/625557bc45cac58e280677877fd8014c582f14c36b377e101a52b972e5d5bcff?s=32&#038;d=identicon&#038;r=G' class='avatar avatar-32' height='32' width='32' /><a href="/cloudray-blog/articles/xendesktop-7-5-delivery-controller-and-other-options-grayed-out-disabled-in-the-installer-gui/">cloudray</a></p><div class="reblogged-content">
<p><strong>Scenario</strong></p>

<p>Recently, when I was trying out the fresh &amp; shiny 7.5 version of Xendesktop, I stumbled on this very basic yet worth highlighting moment, to avoid unnecessary troubleshooting and for a faster POC (especially for first-timers / beginners). This comes at the very beginning, when you run the XenDesktop installer on a windows 2008 server (physical or virtual). After few seconds, once the XenDesktop User-interface window pops up click on the ‘Start’ button as shown below:</p>

<p><a href="/cloudray-blog/assets/wordpress/2014/07/xd11.png"><img loading="lazy" class="alignnone size-medium wp-image-1785" src="/cloudray-blog/assets/wordpress/2014/07/xd11.png" height="220" width="300" alt="xd1"></a></p>

<p>The next screen after you click ‘Start’, you may observe that all the options are grayed out EXCEPT the following:</p>

<ul><li>Virtual Delivery Agent for Windows Desktop OS</li><li>Citrix Studio</li></ul>

<p><a href="/cloudray-blog/assets/wordpress/2014/07/xd21.png"><img loading="lazy" class="alignnone size-medium wp-image-1786" src="/cloudray-blog/assets/wordpress/2014/07/xd21.png" height="200" width="300" alt="xd2"></a></p>

<p><strong>Cause</strong></p>

<p>The Windows Server 2008 R2 Standard (or otherwise) OS is not patched with Service Pack 1. To validate this claim, on the same server where you are installing the XenDesktop, simply go to start &gt; run &gt; type winver and hit enter. Alternatively, type msinfo32…</p>
</div><p class="reblog-source"><a href="/cloudray-blog/articles/xendesktop-7-5-delivery-controller-and-other-options-grayed-out-disabled-in-the-installer-gui/">View original post</a> <span class="more-words">167 more words</span></p></div></div>
