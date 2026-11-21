---
title: "Part3: GPU-VDI deep dive – Post install GPU driver verification"
pubDate: 2013-07-05
description: "Post NVIDIA driver (VIB) installation verification [Exit Maintenance Mode] SSH to the ESXi host, use the command gpuvm to see if the hypervisor is able to detect the GPU memory capacity. Below is an example for your reference. If GPU memory is assigned to VMs, then the GPU maximu"
category: "Enterprise Virtualization"
tags: ["ESXi","GPU","horizon view","NVIDIA","vSphere 5","Horizon","VMware View","vSphere"]
draft: false
---

<address><strong>Post NVIDIA driver (VIB) installation verification</strong></address>
<address>[Exit Maintenance Mode]</address>
<address>SSH to the ESXi host, use the command <b>gpuvm</b> to see if the hypervisor is able to detect the GPU memory capacity. Below is an example for your reference. If GPU memory is assigned to VMs, then the GPU maximum memory and GPU memory left values will NOT be the same. In this example, since there are not powered on VMs, therefore both the values are showing as same.</address>
<address>~ # gpuvm</address>
<address>Xserver unix:0, GPU maximum memory 2076672KB</address>
<address>GPU memory left 2076672KB.</address>
<address>~ #</address>
<address><strong>Post NVIDIA GPU card &amp; driver configuration</strong></address>
<address>As soon as the View pooled desktops are online, the hypervisor automatically allocates GPU memory to each of the desktops (shown below). Based on the View pool settings (as shown below) the hypervisor uses memory either from CPU (software), GPU (hardware) or VMware software (using vSphere client)</address>
<address><a href="/cloudray-blog/assets/wordpress/2013/07/gpu3.png"><img loading="lazy" width="98" height="148" class="size-full wp-image" id="i-1282" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/gpu3.png" srcset="/cloudray-blog/assets/wordpress/2013/07/gpu3.png 98w, /cloudray-blog/assets/wordpress/2013/07/gpu3.png 108w" sizes="auto, (max-width: 98px) 100vw, 98px" /></a></address>
<address><strong>From the ESXi console (SSH):</strong></address>
<address>~ # gpuvm</address>
<address>Xserver unix:0, GPU maximum memory 2076672KB</address>
<address>pid 24686, VM &#8220;viewfltg1&#8221;, reserved 131072KB of GPU memory.</address>
<address>pid 24720, VM &#8220;viewfltg4&#8221;, reserved 131072KB of GPU memory.</address>
<address>pid 24691, VM &#8220;viewfltg2&#8221;, reserved 131072KB of GPU memory.</address>
<address>pid 24692, VM &#8220;viewfltg3&#8221;, reserved 131072KB of GPU memory.</address>
<address>pid 25919, VM &#8220;viewfltg7&#8221;, reserved 131072KB of GPU memory.</address>
<address>pid 25920, VM &#8220;viewfltg8&#8221;, reserved 131072KB of GPU memory.</address>
<address>pid 25674, VM &#8220;viewfltg5&#8221;, reserved 131072KB of GPU memory.</address>
<address>pid 25675, VM &#8220;viewfltg6&#8221;, reserved 131072KB of GPU memory.</address>
<address>pid 52907, VM &#8220;viewfltg9&#8221;, reserved 131072KB of GPU memory.</address>
<address>pid 53146, VM &#8220;viewfltg10&#8221;, reserved 131072KB of GPU memory.</address>
<address>GPU memory left 765952KB.</address>
<address>~ #</address>
