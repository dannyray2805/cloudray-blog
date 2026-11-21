---
title: "Part 2 – GRID on Cloud – Azure or AWS?"
pubDate: 2016-09-28
description: "If you are planning to do some testing and pilot with nVIDIA GRID on one of the two major public cloud providers – Microsoft Azure or Amazon Web Services (AWS), which one would you go for? Answer to it really depends on your objective. Based on my research so far, it appears to m"
category: "AWS"
tags: ["AWS","Azure","GRID","NVIDIA"]
draft: false
---

<p style="text-align:justify;">If you are planning to do some testing and pilot with nVIDIA GRID on one of the two major public cloud providers &#8211; Microsoft Azure or Amazon Web Services (AWS), which one would you go for? Answer to it really depends on your objective.</p>
<p style="text-align:justify;">Based on my research so far, it appears to me that Microsoft Azure is a clear cut choice to purchase GPU-optimised cloud compute. Few of the factors (merits) which supports the Azure platform compared to AWS are as follows:</p>
<ul style="text-align:justify;">
<li>Latest underlying host hardware for the GRID solution</li>
<li>More granular Compute VM options (cores, memory, disk)</li>
<li>Multuple GPU options available &#8211; Kepler/Maxwell</li>
<li>Higher CUDA cores</li>
<li>Higher Number of simultaneous H.264 streams Video Encoding</li>
<li>Competitive or lesser pricing for both windows and linux.</li>
</ul>
<p style="text-align:justify;">To summarize the differences in the platform and configuration between the Azure and AWS cloud offerings, the following tables may be handy checklist to take a quicker decision for your first time customers or otherwise who wants to see the real time performance and user experience:</p>
<div data-shortcode="caption" id="attachment_2175" style="width: 683px" class="wp-caption alignnone"><a href="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws1.png" target="_blank"><img aria-describedby="caption-attachment-2175" data-attachment-id="2175" data-permalink="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws1.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws1.png" data-orig-size="673,641" data-comments-opened="1" data-image-title="grid_azure_aws1" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws1.png" loading="lazy" class="wp-image-2175 size-full" src="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws1.png" alt="grid_azure_aws1" width="673" height="641" srcset="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws1.png 673w, /cloudray-blog/assets/wordpress/2016/09/grid_azure_aws1.png 150w, /cloudray-blog/assets/wordpress/2016/09/grid_azure_aws1.png 300w" sizes="auto, (max-width: 673px) 100vw, 673px" /></a><p id="caption-attachment-2175" class="wp-caption-text">Azure vs AWS Server Hardware for GRID Comparison</p></div>
<div data-shortcode="caption" id="attachment_2183" style="width: 991px" class="wp-caption alignnone"><a href="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws21.png" target="_blank"><img aria-describedby="caption-attachment-2183" data-attachment-id="2183" data-permalink="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws21.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws21.png" data-orig-size="981,385" data-comments-opened="1" data-image-title="grid_azure_aws2" data-image-description="" data-image-caption="&lt;p&gt;Azure vs AWS GRID VM Configuration Comparison&lt;/p&gt;
" data-large-file="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws21.png" loading="lazy" class="wp-image-2183 size-full" src="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws21.png" width="981" height="385" srcset="/cloudray-blog/assets/wordpress/2016/09/grid_azure_aws21.png 981w, /cloudray-blog/assets/wordpress/2016/09/grid_azure_aws21.png 150w, /cloudray-blog/assets/wordpress/2016/09/grid_azure_aws21.png 300w, /cloudray-blog/assets/wordpress/2016/09/grid_azure_aws21.png 768w" sizes="auto, (max-width: 981px) 100vw, 981px" /></a><p id="caption-attachment-2183" class="wp-caption-text">Azure vs AWS GRID VM Configuration Comparison</p></div>
<p style="text-align:justify;"><strong>References</strong></p>
<p style="text-align:justify;"><a href="http://ark.intel.com/compare/81713,64595" target="_blank"><strong>Azure &amp; AWS Host Comparison</strong></a></p>
<p style="text-align:justify;"><strong>Microsoft Azure References</strong></p>
<p style="text-align:justify;"><a href="https://azure.microsoft.com/en-us/blog/azure-n-series-preview-availability/" target="_blank">Azure N-series Availability</a><br />
<a href="https://azure.microsoft.com/en-us/pricing/details/virtual-machines/windows/" target="_blank">Azure pricing</a><br />
<a href="http://images.nvidia.com/content/grid/pdf/microsoft-server-solution.pdf" target="_blank">nVIDIA Azure solution brief</a></p>
<p style="text-align:justify;"><strong>AWS References</strong></p>
<p style="text-align:justify;"><a href="https://aws.amazon.com/ec2/instance-types/" target="_blank">AWS GPU Instances</a><br />
<a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using_cluster_computing.html#gpu-operating-systems" target="_blank">AWS GPU VM Guest OS</a><br />
<a href="https://aws.amazon.com/marketplace/search/results?searchTerms=nvidia+grid&amp;page=1&amp;ref_=nav_search_box" target="_blank">AWS Marketplace</a><br />
<a href="https://aws.amazon.com/ec2/pricing/" target="_blank">AWS pricing</a></p>
