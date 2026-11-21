---
title: "XenDesktop on vSphere error : The Hypervisor could not be contacted"
pubDate: 2013-03-16
description: "Scenario For the first time when you run the Site Configuration wizard in the Desktop Studio management console, at a point where you need to set the Host Connection, you provide your hypervisor information (in this case, it is VMware vSphere) such as Host Connection as https://<"
category: "Desktop Virtualization"
tags: ["vSphere 5","XenDesktop","Enterprise Virtualization","vSphere"]
draft: false
---

<address><strong>Scenario</strong></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd2.png"><img loading="lazy" data-attachment-id="482" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd2.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd2.png" data-orig-size="805,581" data-comments-opened="1" data-image-title="xd2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd2.png" class="alignleft  wp-image-482" alt="xd2" src="/cloudray-blog/assets/wordpress/2013/03/xd2.png" width="240" height="173" srcset="/cloudray-blog/assets/wordpress/2013/03/xd2.png 300w, /cloudray-blog/assets/wordpress/2013/03/xd2.png 240w, /cloudray-blog/assets/wordpress/2013/03/xd2.png 480w, /cloudray-blog/assets/wordpress/2013/03/xd2.png 150w" sizes="auto, (max-width: 240px) 100vw, 240px" /></a></address>
<address>For the first time when you run the Site Configuration wizard in the Desktop Studio management console, at a point where you need to set the Host Connection, you provide your hypervisor information (in this case, it is VMware vSphere) such as Host Connection as <a href="https://&lt;vCenter" rel="nofollow">https://&lt;vCenter</a> FQDN address&gt;/sdk followed by its administrative credentials and hit Next you get the error &#8220;The Hypervisor could not be contacted&#8221;.</address>
<address> <strong>Cause</strong></address>
<address><strong></strong>Generally, this is a known issue and occurs when the vCenter Server does not have a valid SSL certificate that means it uses a default SSL certificate. The XenDesktop/Desktop Studio fails to identify the vCenter/SDK and thus throws the error</address>
<address><strong>Workaround</strong></address>
<address>Connect to the Xendesktop Controller machine using RDP, open the web browser, type in the vCenter FQDN/IP address, you&#8217;ll get a SSL certificate warning, accept it, and then near the IE address bar you&#8217;ll see the invalid SSL certificate, Import the certificate as shown below in screenshots into the physical store of the certificate.</address>
<address>Open vCenter IP/FQDN address in a browser</address>
<address> </address>
<address> </address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd31.png"><img loading="lazy" data-attachment-id="1214" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd31.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd31.png" data-orig-size="648,212" data-comments-opened="1" data-image-title="xd3" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd31.png" class="alignleft  wp-image-1214" alt="xd3" src="/cloudray-blog/assets/wordpress/2013/03/xd31.png" width="512" height="167" srcset="/cloudray-blog/assets/wordpress/2013/03/xd31.png 512w, /cloudray-blog/assets/wordpress/2013/03/xd31.png 150w, /cloudray-blog/assets/wordpress/2013/03/xd31.png 300w, /cloudray-blog/assets/wordpress/2013/03/xd31.png 648w" sizes="auto, (max-width: 512px) 100vw, 512px" /></a> </address>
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
<address>Click on the red cross beside the address bar and click on the Certificate Invalid</address>
<address> </address>
<address> </address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd41.png"><img loading="lazy" data-attachment-id="1215" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd41.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd41.png" data-orig-size="311,308" data-comments-opened="1" data-image-title="xd4" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd41.png" class="alignleft  wp-image-1215" alt="xd4" src="/cloudray-blog/assets/wordpress/2013/03/xd41.png" width="249" height="246" srcset="/cloudray-blog/assets/wordpress/2013/03/xd41.png 249w, /cloudray-blog/assets/wordpress/2013/03/xd41.png 300w, /cloudray-blog/assets/wordpress/2013/03/xd41.png 311w" sizes="auto, (max-width: 249px) 100vw, 249px" /></a></address>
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
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>click View Certificates</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd51.png"><img loading="lazy" data-attachment-id="1216" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd51.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd51.png" data-orig-size="456,519" data-comments-opened="1" data-image-title="xd5" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd51.png" class="alignleft  wp-image-1216" alt="xd5" src="/cloudray-blog/assets/wordpress/2013/03/xd51.png" width="292" height="332" srcset="/cloudray-blog/assets/wordpress/2013/03/xd51.png 292w, /cloudray-blog/assets/wordpress/2013/03/xd51.png 132w, /cloudray-blog/assets/wordpress/2013/03/xd51.png 264w, /cloudray-blog/assets/wordpress/2013/03/xd51.png 456w" sizes="auto, (max-width: 292px) 100vw, 292px" /></a> </address>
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
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>Click on Install Certificate</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd6.png"><img loading="lazy" data-attachment-id="486" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd6.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd6.png" data-orig-size="500,448" data-comments-opened="1" data-image-title="xd6" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd6.png" class="alignleft  wp-image-486" alt="xd6" src="/cloudray-blog/assets/wordpress/2013/03/xd6.png" width="144" height="128" srcset="/cloudray-blog/assets/wordpress/2013/03/xd6.png 144w, /cloudray-blog/assets/wordpress/2013/03/xd6.png 288w, /cloudray-blog/assets/wordpress/2013/03/xd6.png 150w" sizes="auto, (max-width: 144px) 100vw, 144px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>Hit Next, Select Place all certificates in the following store.</address>
<address>Click Browse and select certificate store</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd7.png"><img loading="lazy" data-attachment-id="487" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd7.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd7.png" data-orig-size="501,451" data-comments-opened="1" data-image-title="xd7" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd7.png" class="alignleft  wp-image-487" alt="xd7" src="/cloudray-blog/assets/wordpress/2013/03/xd7.png" width="144" height="130" srcset="/cloudray-blog/assets/wordpress/2013/03/xd7.png 144w, /cloudray-blog/assets/wordpress/2013/03/xd7.png 288w, /cloudray-blog/assets/wordpress/2013/03/xd7.png 150w" sizes="auto, (max-width: 144px) 100vw, 144px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>Scroll down to the bottom, tick mark the check box &#8220;Show physical stores&#8221;</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd8.png"><img loading="lazy" data-attachment-id="488" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd8.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd8.png" data-orig-size="472,310" data-comments-opened="1" data-image-title="xd8" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd8.png" class="alignleft  wp-image-488" alt="xd8" src="/cloudray-blog/assets/wordpress/2013/03/xd8.png" width="180" height="118" srcset="/cloudray-blog/assets/wordpress/2013/03/xd8.png 300w, /cloudray-blog/assets/wordpress/2013/03/xd8.png 180w, /cloudray-blog/assets/wordpress/2013/03/xd8.png 360w, /cloudray-blog/assets/wordpress/2013/03/xd8.png 150w" sizes="auto, (max-width: 180px) 100vw, 180px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>Expand Trusted People &gt; select Local Computer  or Enterprise(if server 2012) &gt; click OK</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd9.png"><img loading="lazy" data-attachment-id="489" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd9.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd9.png" data-orig-size="300,286" data-comments-opened="1" data-image-title="xd9" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd9.png" class="alignleft  wp-image-489" alt="xd9" src="/cloudray-blog/assets/wordpress/2013/03/xd9.png" width="180" height="172" srcset="/cloudray-blog/assets/wordpress/2013/03/xd9.png 180w, /cloudray-blog/assets/wordpress/2013/03/xd9.png 150w, /cloudray-blog/assets/wordpress/2013/03/xd9.png 300w" sizes="auto, (max-width: 180px) 100vw, 180px" /></a></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xs21.png"><img loading="lazy" data-attachment-id="1468" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xs21.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xs21.png" data-orig-size="292,267" data-comments-opened="1" data-image-title="xs2" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xs21.png" class="wp-image-1468 alignleft" alt="xs2" src="/cloudray-blog/assets/wordpress/2013/03/xs21.png" width="146" height="133" srcset="/cloudray-blog/assets/wordpress/2013/03/xs21.png 146w, /cloudray-blog/assets/wordpress/2013/03/xs21.png 150w, /cloudray-blog/assets/wordpress/2013/03/xs21.png 292w" sizes="auto, (max-width: 146px) 100vw, 146px" /></a> </address>
<address><span style="line-height:1.5;"><br />
</span></address>
<address> </address>
<address>  </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>Back to the initial window, click Next</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd10.png"><img loading="lazy" data-attachment-id="490" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd10.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd10.png" data-orig-size="473,262" data-comments-opened="1" data-image-title="xd10" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd10.png" class="alignleft  wp-image-490" alt="xd10" src="/cloudray-blog/assets/wordpress/2013/03/xd10.png" width="180" height="100" srcset="/cloudray-blog/assets/wordpress/2013/03/xd10.png 300w, /cloudray-blog/assets/wordpress/2013/03/xd10.png 180w, /cloudray-blog/assets/wordpress/2013/03/xd10.png 360w, /cloudray-blog/assets/wordpress/2013/03/xd10.png 150w" sizes="auto, (max-width: 180px) 100vw, 180px" /></a> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address>click Finish</address>
<address> </address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd11.png"><img loading="lazy" data-attachment-id="491" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd11.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd11.png" data-orig-size="503,446" data-comments-opened="1" data-image-title="xd11" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd11.png" class="alignleft  wp-image-491" alt="xd11" src="/cloudray-blog/assets/wordpress/2013/03/xd11.png" width="180" height="160" srcset="/cloudray-blog/assets/wordpress/2013/03/xd11.png 300w, /cloudray-blog/assets/wordpress/2013/03/xd11.png 180w, /cloudray-blog/assets/wordpress/2013/03/xd11.png 360w, /cloudray-blog/assets/wordpress/2013/03/xd11.png 150w" sizes="auto, (max-width: 180px) 100vw, 180px" /></a><span style="line-height:1.5;">You will see the message &#8220;The import was successful&#8221;</span></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/03/xd12.png"><img loading="lazy" data-attachment-id="492" data-permalink="/cloudray-blog/assets/wordpress/2013/03/xd12.png" data-orig-file="/cloudray-blog/assets/wordpress/2013/03/xd12.png" data-orig-size="226,138" data-comments-opened="1" data-image-title="xd12" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2013/03/xd12.png" class="alignleft  wp-image-492" alt="xd12" src="/cloudray-blog/assets/wordpress/2013/03/xd12.png" width="136" height="83" srcset="/cloudray-blog/assets/wordpress/2013/03/xd12.png 136w, /cloudray-blog/assets/wordpress/2013/03/xd12.png 150w, /cloudray-blog/assets/wordpress/2013/03/xd12.png 226w" sizes="auto, (max-width: 136px) 100vw, 136px" /></a></address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address> </address>
<address><span style="line-height:1.5;">To verify, open </span><span style="line-height:1.5;">Microsoft</span><span style="line-height:1.5;"> management console (MMC), Add the Certificates </span><span style="line-height:1.5;">snap-in</span><span style="line-height:1.5;">  navigate to the Trusted certificates and you can see the vCenter default certificate. </span></address>
<address> </address>
<address>Now at this stage, return to your Controller/Desktop Studio and re-run the Site Configuration wizard and it should now connect to the vSphere hypervisor.</address>
<address> </address>
<address>Hope this helps&#8230;</address>
