---
title: "Netscaler Access Gateway v11 fails to connect to storefront due to TLSv1.2 schannel errors"
pubDate: 2015-09-12
description: "Scenario On a recent customer deployment, I came across this issue where externally, using access gateway connecting to the citrix environment failing, it passed the LDAP authentication stage and then redirection to the backend storefront (LB/server) was not happening, the page s"
category: "Enterprise Virtualization"
tags: ["netscaler gateway","storefront","NetScaler Gateway"]
draft: false
---

<p><strong>Scenario</strong></p>
<p>On a recent customer deployment, I came across this issue where externally, using access gateway connecting to the citrix environment failing, it passed the LDAP authentication stage and then redirection to the backend storefront (LB/server) was not happening, the page simply goes blank (white) with an hour glass.</p>
<p><strong>Environment</strong></p>
<ul>
<li>Netscaler MPX 5500</li>
<li>Netscaler version 11.0 build 62.10.nCore</li>
<li>Storefront 2.6</li>
<li>XenDesktop 7.6</li>
<li>Configured to use single FQDN for both internally and externally</li>
</ul>
<p><strong>Findings</strong></p>
<p>On further investigation, found several errors in the event log in the storefront server:</p>
<p>Log Name: System<br />
Source: Schannel<br />
Date: 11/09/2015 8:04:52 AM<br />
Event ID: 36874<br />
Task Category: None<br />
Level: Error<br />
Keywords:<br />
User: SYSTEM<br />
Computer: &lt;computer name&gt;<br />
Description:<br />
An TLS 1.2 connection request was received from a remote client application, but none of the cipher suites supported by the client application are supported by the server. The SSL connection request has failed.</p>
<p>Searched online and found the following two pointers:</p>
<p>Referred the citrix forum as well &#8211; <a href="http://discussions.citrix.com/topic/368520-netscaler-11-and-storefront-30-load-balancing-broken/" rel="nofollow">http://discussions.citrix.com/topic/368520-netscaler-11-and-storefront-30-load-balancing-broken/</a></p>
<p>NS 11.0.62.10.nc release notes suggest that <a href="https://www.citrix.com/content/dam/citrix/en_us/documents/downloads/netscaler-adc/NS_11_0_62_10.html" rel="nofollow">https://www.citrix.com/content/dam/citrix/en_us/documents/downloads/netscaler-adc/NS_11_0_62_10.html</a></p>
<p>Even though TLS protocol versions 1.1 and 1.2 are not supported by firmware version 1.1, the protocols incorrectly appear as enabled by default on an SSL virtual server.<br />
Workaround: Disable TLS1.1/1.2 explicitly on the virtual server.<br />
[# 576274]</p>
<p>Workaround tried however did not work, then called Citrix support and they suggested to perform the following:</p>
<p><strong>Workaround 1</strong></p>
<p>In Netscaler Access Gateway section, under Sessions &gt; Session Profiles &gt; Edit: change the storefront address in the session profiles from https:// to http:// addresses and re-enable the TLS v1.2/1.1</p>
<p><strong>Workaround 2</strong></p>
<p>After trying the option, externally, the page now redirects to the citrix storefront page and enumerates the apps/desktops however the published desktop launches and throws an error status code 1030. Went ahead and disabled the TLS v1.2/1.1 on the access gateway page and all worked OK!</p>
<p>This might be a concern for security centric organisations and may be there is a better and convincing way to handle this scenario.</p>
<p><strong>Conclusion</strong></p>
<p>Lastly, as of at the time of writing this blog, this is a known issue in NS MPX + v11.0 firmware &#8211; TLS/schannel errors in storefront and external access fails to connect to backend storefront LB/server. Citrix indicates Mircosoft do not support TLS v1.2 on the windows storefront server and/or some issues with the NS v11.0 (still unknown, hope this get fixed in near future)</p>
