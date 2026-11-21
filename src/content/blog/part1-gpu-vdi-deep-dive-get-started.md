---
title: "Part1: GPU-VDI deep dive – Get Started"
pubDate: 2013-06-30
description: "Testing NVIDIA GPU (Quadro4000) with Horizon View 5.2 This part of the GPU powered VDI series contains the initial gathering of software, drivers and knowing the power of the GPU card being used in your testing. In my testing, I took Quadro 4000 GPU to test with View 5.2. Please "
category: "Enterprise Virtualization"
tags: ["ESXi","GPU","horizon view","NVIDIA","Horizon","VMware View","vSphere"]
draft: false
---

<address><strong>Testing NVIDIA GPU (Quadro4000) with Horizon View 5.2</strong></address>
<address>This part of the GPU powered VDI series contains the initial gathering of software, drivers and knowing the power of the GPU card being used in your testing. In my testing, I took Quadro 4000 GPU to test with View 5.2. </address>
<address>Please note this is just a get started guide and not a benchmarking, performance and/or scalability testing scenarios.</address>
<address><strong>Quadro 4000 Technical Specifications</strong></address>
<table border="1" cellspacing="0" cellpadding="0">
<tbody>
<tr>
<td valign="top" width="319">
<address><strong>Specifications</strong></address>
</td>
<td valign="top" width="319">
<address><strong>Quadro 4000</strong></address>
</td>
</tr>
<tr>
<td valign="top" width="319">
<address>CUDA PARALLEL PROCESSING CORES</address>
</td>
<td valign="top" width="319">
<address>256</address>
</td>
</tr>
<tr>
<td valign="top" width="319">
<address>FRAME BUFFER MEMORY</address>
</td>
<td valign="top" width="319">
<address>2 GB GDDR5</address>
</td>
</tr>
<tr>
<td valign="top" width="319">
<address>MEMORY INTERFACE</address>
</td>
<td valign="top" width="319">
<address>256-bit</address>
</td>
</tr>
<tr>
<td valign="top" width="319">
<address>MEMORY BANDWIDTH</address>
</td>
<td valign="top" width="319">
<address>89.6 GB/s</address>
</td>
</tr>
<tr>
<td valign="top" width="319">
<address>MAX POWER CONSUMPTION</address>
</td>
<td valign="top" width="319">
<address>142 W</address>
</td>
</tr>
<tr>
<td valign="top" width="319">
<address>GRAPHICS BUS</address>
</td>
<td valign="top" width="319">
<address>PCI Express 2.0 x 16</address>
</td>
</tr>
<tr>
<td valign="top" width="319">
<address>DISPLAY CONNECTORS</address>
</td>
<td valign="top" width="319">
<address>DL-DVI-I (1), DP (2), Stereo (1 optional)</address>
</td>
</tr>
<tr>
<td valign="top" width="319">
<address>THERMAL SOLUTION</address>
</td>
<td valign="top" width="319">
<address>Active</address>
</td>
</tr>
</tbody>
</table>
<address><strong>Quadro 4000 compared to other cards</strong></address>
<address> <a href="/cloudray-blog/assets/wordpress/2013/06/gpu1.png"><img loading="lazy" width="650" height="247" class="size-full wp-image" id="i-1269" alt="Image" src="/cloudray-blog/assets/wordpress/2013/06/gpu1.png" srcset="/cloudray-blog/assets/wordpress/2013/06/gpu1.png 650w, /cloudray-blog/assets/wordpress/2013/06/gpu1.png 150w, /cloudray-blog/assets/wordpress/2013/06/gpu1.png 300w, /cloudray-blog/assets/wordpress/2013/06/gpu1.png 768w, /cloudray-blog/assets/wordpress/2013/06/gpu1.png 1024w, /cloudray-blog/assets/wordpress/2013/06/gpu1.png 1151w" sizes="auto, (max-width: 650px) 100vw, 650px" /></a></address>
<address><i>Source: </i><a href="http://www.nvidia.in/docs/IO/40049/NV_DS_Quadro_RemoteFX_LR.pdf"><i>http://www.nvidia.in/docs/IO/40049/NV_DS_Quadro_RemoteFX_LR.pdf</i></a><i></i></address>
<address> </address>
<address><strong>NVIDIA GPU driver supported for VMware vSGA</strong></address>
<address> <a href="/cloudray-blog/assets/wordpress/2013/06/gpu2.png"><img loading="lazy" width="650" height="303" class="size-full wp-image" id="i-1271" alt="Image" src="/cloudray-blog/assets/wordpress/2013/06/gpu2.png" srcset="/cloudray-blog/assets/wordpress/2013/06/gpu2.png 650w, /cloudray-blog/assets/wordpress/2013/06/gpu2.png 150w, /cloudray-blog/assets/wordpress/2013/06/gpu2.png 300w, /cloudray-blog/assets/wordpress/2013/06/gpu2.png 768w, /cloudray-blog/assets/wordpress/2013/06/gpu2.png 964w" sizes="auto, (max-width: 650px) 100vw, 650px" /></a></address>
<address><strong>New in Release 304.76:</strong></address>
<address>
<ul>
<li>This driver enables VMware&#8217;s vSGA shared GPU capabilities.</li>
<li>Hardware based graphics acceleration for 3D workloads for VMware Horizon View virtual desktops or vSphere virtual machines.</li>
</ul>
</address>
<address><span style="text-decoration:underline;"><strong>Supported Products</strong></span></address>
<address><b>Quadro series:</b><br />
6000, 5000, 4000</address>
<address><b>M-Class Processors:</b><br />
Tesla M2070-Q</address>
<address><b>GRID Series:</b><br />
GRID K2, GRID K1</address>
<address>Additional Information</address>
<address>
<ul>
<li>Supports VMware Horizon View 5.2 or later</li>
<li>Requires all virtual machines to be at least VMware HWv9 compatible</li>
</ul>
</address>
<address>Here you can find the VMware HCL for vSGA</address>
<address><a href="http://www.vmware.com/resources/compatibility/vcl/vsga.php">VMware Compatibility Guide &#8211; Virtual Shared Graphics Acceleration (vSGA)</a></address>
<address>Here you can find the NVIDIA driver (VIB) for ESXi 5.1</address>
<address><a href="http://www.nvidia.com/object/vmware-vsphere-esxi-5.1-304.76-driver.html">VMware ESXi VIB file to enable vSGA</a></address>
