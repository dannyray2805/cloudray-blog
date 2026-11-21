---
title: "NetScaler Bug :: invalid admin bind credentials"
pubDate: 2016-03-29
description: "Scenario During one of my deployment at a customer site, bumped across this bug around the latest build of NetScaler. Build Version: 11.0 64.34.nc Under Authentication > Dashboard, the Status will show the error instead of Up/green (assuming that the Firewall rules are in-place/O"
category: "Enterprise Virtualization"
tags: ["NetScaler"]
draft: false
---

<p><strong>Scenario</strong></p>
<p>During one of my deployment at a customer site, bumped across this bug around the latest build of NetScaler. Build Version: 11.0 64.34.nc</p>
<p>Under Authentication &gt; Dashboard, the Status will show the error instead of Up/green (assuming that the Firewall rules are in-place/OK):</p>
<p><a href="/cloudray-blog/assets/wordpress/2016/03/nsbug.png" rel="attachment wp-att-2052"><img loading="lazy" data-attachment-id="2052" data-permalink="/cloudray-blog/assets/wordpress/2016/03/nsbug.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/03/nsbug.png" data-orig-size="936,244" data-comments-opened="1" data-image-title="nsbug" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/03/nsbug.png" class="alignnone size-medium wp-image-2052" src="/cloudray-blog/assets/wordpress/2016/03/nsbug.png" alt="nsbug" width="300" height="78" srcset="/cloudray-blog/assets/wordpress/2016/03/nsbug.png 300w, /cloudray-blog/assets/wordpress/2016/03/nsbug.png 600w, /cloudray-blog/assets/wordpress/2016/03/nsbug.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px"></a></p>
<p>The issue is seen when you try to add the authentication server/profile, in this case it is LDAP, in the add auth page &#8211; when you enter the LDAP bind credentials (with special characters) and perform &#8216;retrieve attributes&#8217; task, the page refreshes shows up as down invalid admin bind credentials.</p>
<p><a href="/cloudray-blog/assets/wordpress/2016/03/nsbug1.png" rel="attachment wp-att-2053"><img loading="lazy" data-attachment-id="2053" data-permalink="/cloudray-blog/assets/wordpress/2016/03/nsbug1.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/03/nsbug1.png" data-orig-size="803,166" data-comments-opened="1" data-image-title="nsbug1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/03/nsbug1.png" class="alignnone size-medium wp-image-2053" src="/cloudray-blog/assets/wordpress/2016/03/nsbug1.png" alt="nsbug1" width="300" height="62" srcset="/cloudray-blog/assets/wordpress/2016/03/nsbug1.png 300w, /cloudray-blog/assets/wordpress/2016/03/nsbug1.png 600w, /cloudray-blog/assets/wordpress/2016/03/nsbug1.png 150w" sizes="auto, (max-width: 300px) 100vw, 300px"></a></p>
<p>&nbsp;</p>
<p><strong>Workaround</strong></p>
<p>Use an account with no special characters (I understand this may not be ideal from a security perspective therefore I tried adding the authentication server from CLI and the outcome still is same. Hopefully this should be addressed in the next release of netscaler build)</p>
<p>Reference forum discussion&nbsp;<a href="http://discussions.citrix.com/topic/373583-down-%E2%80%93-invalid-admin-bind-credentials/">http://discussions.citrix.com/topic/373583-down-%E2%80%93-invalid-admin-bind-credentials/</a></p>
