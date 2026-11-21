---
title: "VMware View 5.1 error while creating a pool: The domain is not listed in guest customization wizard screen"
pubDate: 2013-01-24
description: "Scenario While adding/configuring a pool in View Administrator, you may come across this situation wherein you get an error “unable to retrieve information from Active Directory for domain null” under the guest customization section of the pool creation wizard. The domain field d"
category: "Desktop Virtualization"
tags: ["VMware View","Enterprise Virtualization"]
draft: false
---

<address><strong>Scenario</strong></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/01/v4.png"><img loading="lazy" data-attachment-id="371" data-permalink="/cloudray-blog/assets/wordpress/2013/01/v4.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/01/v4.png" data-orig-size="783,547" data-comments-opened="1" data-image-title="v4" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/01/v4.png" class="alignleft size-thumbnail wp-image-371" alt="v4" src="/cloudray-blog/assets/wordpress/2013/01/v4.png" width="150" height="104" srcset="/cloudray-blog/assets/wordpress/2013/01/v4.png 150w, /cloudray-blog/assets/wordpress/2013/01/v4.png 300w" sizes="auto, (max-width: 150px) 100vw, 150px" /></a></address>
<address>While adding/configuring a pool in View Administrator, you may come across this situation wherein you get an error &#8220;unable to retrieve  information  from Active Directory for domain null&#8221; under the guest customization section of the pool creation wizard. The domain field drop-down  may be empty and you cannot browse the container of your active directory using the &#8220;Browse..&#8221; button.</address>
<address> </address>
<address> </address>
<address><strong>Cause</strong></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/01/v5.png"><img loading="lazy" data-attachment-id="372" data-permalink="/cloudray-blog/assets/wordpress/2013/01/v5.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/01/v5.png" data-orig-size="522,589" data-comments-opened="1" data-image-title="v5" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/01/v5.png" class="alignleft size-thumbnail wp-image-372" alt="v5" src="/cloudray-blog/assets/wordpress/2013/01/v5.png" width="132" height="150" srcset="/cloudray-blog/assets/wordpress/2013/01/v5.png 132w, /cloudray-blog/assets/wordpress/2013/01/v5.png 264w" sizes="auto, (max-width: 132px) 100vw, 132px" /></a></address>
<address>This happens when you did not or missed to add your domain by authenticating using domain admin credentials during configuring the View Composer settings.</address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address><strong>Solution</strong></address>
<address>In the Vmware View Administrator Console, complete the following:</address>
<address>1) Under View Configuration drop-down, select servers<br />
2) Select your Vcenter server and click edit<br />
3) Select Edit under &#8220;View Composer Server Settings&#8221;<br />
4) Under Domains select &#8220;Verify Server Information&#8221;<br />
5) Add your domain</address>
<address> </address>
<address> </address>
<address>
<div>Alternate reference URL where same issue has been confronted by others:  <a href="http://communities.vmware.com/message/1624368">http://communities.vmware.com/message/1624368</a></div>
</address>
