---
title: "Part 1 – nVIDIA GRID Offerings – quick reference"
pubDate: 2016-09-22
description: "As you may already be seeing lots of information flowing around in the internet around the GRID virtualization solution delivered by nVIDIA, there have been some quick and significant changes (improvements) over the last few years around the GRID virtualization offerings from nVI"
category: "Enterprise Virtualization"
tags: ["GRID","NVIDIA","vdga","vgpu","vsga"]
draft: false
---

<p class="clear" style="text-align:justify;">As you may already be seeing lots of information flowing around in the internet around the GRID virtualization solution delivered by nVIDIA, there have been some quick and significant changes (improvements) over the last few years around the GRID virtualization offerings from nVIDIA GRID integration with VMware, Citrix and Microsoft for the Blast Extreme/PCoIP, HDX/3D Pro and RemoteFX protocol respectively, to deliver Graphics accelerated virtual apps and desktops. Per my opinion, out of the three leading vendors, VMware and Citrix have been aggressive in their commitment compared to Microsoft. However it may be aggressive with the introduction of Windows Server 2016 architecture and beyond.</p>
<p class="clear" style="text-align:justify;">Having said that, I thought why not just put together a quick reference of the three primary GRID Card offerings from nVIDIA, their use-cases, vGPU profiles, licensing and other requirements. This may come handy for the Sales and the Pre-Sales team to basically engage with their customer base to identify the needs of User Experience at its highest quality apart from the graphics intensive apps &amp; desktop virtualization.</p>
<p class="clear" style="text-align:justify;"><strong>Important Note (Disclaimer): </strong>Please be aware while reading this that many of the features, functionalities may not have been tested, validated and thus may change from real-time results. Therefore, I strongly recommend you to leverage (as applicable) the official documentation, whitepaper and blogs from nVIDIA, Citrix, VMware and Microsoft or other reliable sources, as there are continuous changes and updates are being released constantly. Few of the important official documentation are listed in the references section at the bottom of this blog.</p>
<h2 class="clear" style="text-align:justify;">  GRID Solution Matrix with VMware, Citrix and Microsoft</h2>
<table width="551">
<tbody>
<tr>
<td colspan="4" width="551"><span style="color:#000000;"><strong>GRID Software Editions</strong></span></td>
</tr>
<tr>
<td width="185"><strong> Features &amp; Components</strong></td>
<td width="123"><strong>GRID Virtual Application (vApp)</strong></td>
<td width="107"><strong>GRID Virtual PC (vPC)</strong></td>
<td width="136"><strong>GRID Virtual WorkStation (vWS)</strong></td>
</tr>
<tr>
<td width="185">nVIDIA GPU cards supported</td>
<td width="123">Tesla M10 (User</p>
<p>Density-Optimized)</td>
<td width="107">Tesla M60 (Performance-Optimized)</td>
<td width="136">Tesla M6 (Blade-</p>
<p>Optimized)</td>
</tr>
<tr>
<td width="185">Remoting App &amp; Desktop solutions supported</td>
<td width="123">XenApp, Horizon Hosted Apps (RDSH/ThinApp)</td>
<td width="107">XenDesktop, Horizon View/vSGA, RemoteFX, vDGA</td>
<td width="136">Workstation PCs with GPU passthrough, High-end VDI (desktop OS)</td>
</tr>
<tr>
<td width="185">Use-cases or user profiles</td>
<td width="123">Knowledge/task worker</td>
<td width="107">Business/Power User/Medium 3D worker</td>
<td width="136">High-end &amp; powerful Designers / 3D app users</td>
</tr>
<tr>
<td width="185">Client OS supported</td>
<td width="123">N/A</td>
<td width="107">Windows</td>
<td width="136">Windows/Linux</td>
</tr>
<tr>
<td width="185">Maximum Displays</td>
<td width="123">N/A</td>
<td width="107">4</td>
<td width="136">4</td>
</tr>
<tr>
<td width="185">Maximum Resolution</td>
<td width="123">N/A</td>
<td width="107">2560&#215;1600</td>
<td width="136">4096&#215;2160 (4K)</td>
</tr>
<tr>
<td width="185">CUDA &amp; OpenCL Supported</td>
<td width="123">Yes (only on 8GB 1:1 profiles i.e. M10-8A and M10-8Q)</td>
<td width="107">Yes (only on 8GB 1:1 profiles i.e. M60-8A and M60-8Q)</td>
<td width="136">Yes (only on 8GB 1:1 profiles i.e. M6-8A and M6-8Q)</td>
</tr>
<tr>
<td width="185">DirectX 12, Direct2D, and DirectX Video Acceleration (DXVA)</td>
<td width="123">Yes</td>
<td width="107">Yes</td>
<td width="136">Yes</td>
</tr>
<tr>
<td width="185">OpenGL 4.5</td>
<td width="123">Yes</td>
<td width="107">Yes</td>
<td width="136">Yes</td>
</tr>
<tr>
<td width="185">NVIDIA GRID SDK (remote graphics acceleration)</td>
<td width="123">Yes</td>
<td width="107">Yes</td>
<td width="136">Yes</td>
</tr>
<tr>
<td width="185">GPU Pass-through Supported</td>
<td width="123">Yes (only on 8GB 1:1 profiles)</td>
<td width="107"></td>
<td width="136">Yes (only on 8GB 1:1 profiles)</td>
</tr>
<tr>
<td width="185">Bare-Metal Supported</td>
<td width="123">Yes (Only NVIDIA Tesla M6 Hardware supported as primary display device)</td>
<td width="107"></td>
<td width="136">Yes (Only NVIDIA Tesla M6 Hardware supported as primary display device)</td>
</tr>
<tr>
<td colspan="4" width="551"><strong>GRID Card Technical Specifications</strong></td>
</tr>
<tr>
<td width="185"><strong>GPU Card</strong></td>
<td width="123"><strong>Tesla M10</strong></td>
<td width="107"><strong>Tesla M60</strong></td>
<td width="136"><strong>Tesla M6</strong></td>
</tr>
<tr>
<td width="185">OEM hardware consideration</td>
<td width="123">designed for rack and tower servers, optimized for maximum user density per host</td>
<td width="107">designed for rack and tower servers, optimized for performance</td>
<td width="136">designed for blade servers and converged</td>
</tr>
<tr>
<td width="185">Number of GPUs</td>
<td width="123">Quad Mid-Level Maxwell</td>
<td width="107">Dual High-End Maxwell</td>
<td width="136">Single High-End Maxwell</td>
</tr>
<tr>
<td width="185">Total NVIDIA CUDA®Cores</td>
<td width="123">2,560 (640 per GPU)</td>
<td width="107">4,096 (2,048 per GPU)</td>
<td width="136">1,536</td>
</tr>
<tr>
<td width="185">Total Memory Size</td>
<td width="123">32 GB GDDR5 (8 GB per GPU)</td>
<td width="107">16 GB GDDR5 (8 GB per GPU)</td>
<td width="136">8 GB GDDR5</td>
</tr>
<tr>
<td width="185">Max vGPU Instances</td>
<td width="123">64</td>
<td width="107">32</td>
<td width="136">16</td>
</tr>
<tr>
<td width="185">Max Power</td>
<td width="123">225 W</td>
<td width="107">300 W</td>
<td width="136">100 W</td>
</tr>
<tr>
<td width="185">Form Factor</td>
<td width="123">PCIe 3.0 Dual Slot (rack)</td>
<td width="107">PCIe 3.0 Dual Slot (rack)</td>
<td width="136">MXM (blade)</td>
</tr>
<tr>
<td width="185">Board Dimensions</td>
<td width="123">10.5&#8243; x 4.4&#8243;</td>
<td width="107">10.5&#8243; x 4.4&#8243;</td>
<td width="136">3.2&#8243; x 4.1&#8243;</td>
</tr>
<tr>
<td width="185">Cooling Solution</td>
<td width="123">Passive</td>
<td width="107">Passive / Active</td>
<td width="136">Bare Board</td>
</tr>
<tr>
<td colspan="4" width="551"><strong>GRID Licensing Model &#8211; Concurrent User (CCU)</strong></td>
</tr>
<tr>
<td width="185">Licence Type &#8211; Option 1</td>
<td colspan="3" width="366">Perpetual (one-time) + SUMS* (first year mandatory)</td>
</tr>
<tr>
<td width="185">Licence Type &#8211; Option 2</td>
<td colspan="3" width="366">Annual Subscription &#8211; pay as you go (yearly renewal)</td>
</tr>
<tr>
<td width="185">License Entitlement</td>
<td width="123">vApps</td>
<td width="107">vPC + vApps (mixed environment)</td>
<td width="136">vWS + vApps (mixed environment)</td>
</tr>
<tr>
<td colspan="4" width="551">*Support, Updates, and Maintenance Subscriptions (SUMS) ensures that you have 24&#215;7 access to technical support, along with timely software patches, updates, and upgrades. SUMS is included in your NVIDIA GRID software subscription, but is a required one-year add-on if you choose a perpetual license. NVIDIA GRID K1 and K2 GPUs do not require a license to run vGPU.</td>
</tr>
<tr>
<td colspan="4" width="551"><strong>License Bundle Inclusions</strong></td>
</tr>
<tr>
<td width="185"><strong>GPU Card</strong></td>
<td width="123"><strong>Tesla M10</strong></td>
<td width="107"><strong>Tesla M60</strong></td>
<td width="136"><strong>Tesla M6</strong></td>
</tr>
<tr>
<td width="185">Graphics drivers &#8211; Windows</td>
<td width="123"></td>
<td width="107">√</td>
<td width="136"></td>
</tr>
<tr>
<td width="185">Graphics drivers &#8211; Windows/Linux Baremetal, Pass-through and vGPU drivers</td>
<td width="123">√</td>
<td width="107"></td>
<td width="136">√</td>
</tr>
<tr>
<td width="185">GRID vGPU host software</td>
<td width="123">√</td>
<td width="107">√</td>
<td width="136">√</td>
</tr>
<tr>
<td width="185">VMware vSGA driver</td>
<td width="123"></td>
<td width="107">√</td>
<td width="136"></td>
</tr>
<tr>
<td width="185">Tesla iromflsh<br />
gpumodeswitch tool for<br />
graphics/compute mode<br />
change</td>
<td width="123">√</td>
<td width="107">√</td>
<td width="136">√</td>
</tr>
<tr>
<td width="185">NVIDIA License Manager</td>
<td width="123">√</td>
<td width="107">√</td>
<td width="136">√</td>
</tr>
<tr>
<td width="185">1 GRID Virtual App<br />
Edition for RDSH App<br />
hosting</td>
<td width="123"></td>
<td width="107">√</td>
<td width="136">√</td>
</tr>
<tr>
<td colspan="4" width="551"><strong>NVIDIA GRID Certified Servers</strong></td>
</tr>
<tr>
<td width="185">GPU Card</td>
<td width="123">Tesla M10</td>
<td width="107">Tesla M60</td>
<td width="136">Tesla M6</td>
</tr>
<tr>
<td width="185">NVIDIA Certified Server Compatibility URL</td>
<td width="123"><a href="http://www.nvidia.com/object/grid-certified-servers.html?manufacturer=All%20Manufacturers&amp;Height=All%20Heights&amp;CardModels=M10" target="_blank">Tesla M10</a></td>
<td width="107"><a href="http://www.nvidia.com/object/grid-certified-servers.html?manufacturer=All%20Manufacturers&amp;Height=All%20Heights&amp;CardModels=M60" target="_blank">Tesla M60</a></td>
<td width="136"><a href="http://www.nvidia.com/object/grid-certified-servers.html?manufacturer=All%20Manufacturers&amp;Height=All%20Heights&amp;CardModels=M6" target="_blank">Tesla M6</a></td>
</tr>
<tr>
<td width="185">Manufacturer</td>
<td width="123">ASRock Rack<br />
ASUS<br />
Dell<br />
Gigabyte<br />
Inspur<br />
Leadtek<br />
Nutanix<br />
Supermicro<br />
Tyan</td>
<td width="107">Advantech<br />
ASRock Rack<br />
ASUS<br />
Cisco<br />
Cubix<br />
Dell<br />
Fujitsu<br />
Gigabyte<br />
Hitachi<br />
HP<br />
Huawei<br />
Inspur<br />
Inventec<br />
Leadtek<br />
Lenovo<br />
Magma<br />
NEC<br />
Nutanix<br />
QCT<br />
Sugon<br />
Supermicro<br />
Themix<br />
Tyan<br />
VDI-Appliance</td>
<td width="136">Amulet Hotkey<br />
Cisco<br />
HP</td>
</tr>
<tr>
<td width="185"></td>
<td width="123"></td>
<td width="107"></td>
<td width="136"></td>
</tr>
</tbody>
</table>
<h2 class="clear" style="text-align:justify;">nVIDIA GRID Profiles &amp; Configuration Matrix</h2>
<div data-shortcode="caption" id="attachment_2149" style="width: 727px" class="wp-caption alignnone"><a href="/cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png" target="_blank"><img aria-describedby="caption-attachment-2149" loading="lazy" data-attachment-id="2149" data-permalink="/cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png" data-orig-size="799,702" data-comments-opened="1" data-image-title="nvda_vgpu_profiles_matrix" data-image-description="" data-image-caption="&lt;p&gt;GRID GPU Profile and Configuration Matrix&lt;/p&gt;
" data-large-file="/cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png" class="wp-image-2149" src="/cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png" alt="GRID GPU Profile and Configuration Matrix" width="717" height="630" srcset="/cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png 717w, /cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png 150w, /cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png 300w, /cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png 768w, /cloudray-blog/assets/wordpress/2016/09/nvda_vgpu_profiles_matrix.png 799w" sizes="auto, (max-width: 717px) 100vw, 717px" /></a><p id="caption-attachment-2149" class="wp-caption-text">GRID GPU Profile and Configuration Matrix</p></div>
<h2 class="clear" style="text-align:justify;">API, Open-source programming Language Support Matrix for GRID with VMware, Citrix and Microsoft</h2>
<div class="clear" style="text-align:justify;">
<div data-shortcode="caption" id="attachment_2135" style="width: 777px" class="wp-caption alignnone"><a href="/cloudray-blog/assets/wordpress/2016/09/gpu_opengl-cl-directx-matrix1.png" target="_blank"><img aria-describedby="caption-attachment-2135" loading="lazy" data-attachment-id="2135" data-permalink="/cloudray-blog/assets/wordpress/2016/09/gpu_opengl-cl-directx-matrix1.png" data-orig-file="/cloudray-blog/assets/wordpress/2016/09/gpu_opengl-cl-directx-matrix1.png" data-orig-size="874,285" data-comments-opened="1" data-image-title="gpu_opengl-cl-directx-matrix" data-image-description="" data-image-caption="" data-large-file="/cloudray-blog/assets/wordpress/2016/09/gpu_opengl-cl-directx-matrix1.png" class="wp-image-2135" src="/cloudray-blog/assets/wordpress/2016/09/gpu_opengl-cl-directx-matrix1.png" width="767" height="250" srcset="/cloudray-blog/assets/wordpress/2016/09/gpu_opengl-cl-directx-matrix1.png 767w, /cloudray-blog/assets/wordpress/2016/09/gpu_opengl-cl-directx-matrix1.png 150w, /cloudray-blog/assets/wordpress/2016/09/gpu_opengl-cl-directx-matrix1.png 300w, /cloudray-blog/assets/wordpress/2016/09/gpu_opengl-cl-directx-matrix1.png 874w" sizes="auto, (max-width: 767px) 100vw, 767px" /></a><p id="caption-attachment-2135" class="wp-caption-text">GRID &#8211; API Support Matrix</p></div>
</div>
<div class="clear" style="text-align:justify;"><strong>Important Notes from above table:</strong></div>
<div class="clear" style="text-align:justify;">*<em>vSGA</em> is supported only by Horizon<br />
*<em>GPU pass-through</em> requires special hypervisor enablement which is available in VMware vSphere Hypervisor (ESXi) and Citrix XenServer.<br />
*<em>Windows Server 2016</em> supports NVIDIA GPU pass-through with Discrete Device Assignment (DDA).</div>
<h2> References</h2>
<h3><strong>nVIDIA GRID licensing, Packaging and User Guides</strong></h3>
<ul class="greenArrow" style="text-align:justify;">
<li><a href="http://images.nvidia.com/content/pdf/grid/guides/GRID-Packaging-and-Licensing-Guide.pdf" target="_blank">NVIDIA GRID Packaging and Licensing Guide</a></li>
<li><a href="http://images.nvidia.com/content/pdf/grid/guides/GRID-Licensing-Guide.pdf" target="_blank">GRID Licensing User Guide</a></li>
<li><a href="http://images.nvidia.com/content/pdf/grid/guides/GRID-vGPU-User-Guide.pdf" target="_blank">GRID Virtual GPU User Guide </a></li>
<li>For latest NVIDIA GRID updates refer the detailed <a href="https://virtuallyvisual.wordpress.com/tag/nvidia/" target="_blank">blogs</a> by <a class="ProfileHeaderCard-screennameLink u-linkComplex js-nav" href="https://twitter.com/rhbBSE">@<span class="u-linkComplex-target">rhbBSE</span></a></li>
<li><strong>Where to download nVIDIA GRID software? </strong>As per the nVIDIA portal, M6 and M60 require the purchase of NVIDIA GRID software, download your software licenses <a href="https://nvidia.flexnetoperations.com/control/nvda/login" target="_blank">here </a></li>
<li><a href="http://nvidia.custhelp.com/app/answers/detail/a_id/4120/kw/download%20grid%20vgpu/session/L3RpbWUvMTQ2NTU5Mzg0OC9zaWQvSWhjX01KU20%3D" target="_blank">Where to find the drivers for NVIDIA GRID 2.0 vGPU and up, including M60 and M6 drivers</a></li>
</ul>
<h3><strong>VMware GPU References</strong></h3>
<ul>
<li><a href="http://www.vmware.com/content/dam/digitalmarketing/vmware/en/pdf/techpaper/vmware-horizon-view-graphicase-study-acceleration-deployment-white-paper.pdf" target="_blank">Graphics Acceleration in View Virtual Desktops</a></li>
<li><a href="http://www.vmware.com/content/dam/digitalmarketing/vmware/en/pdf/techpaper/vmware-horizon-6-view-virtual-desktop-3d-graphics-reference-architecture-white-paper.pdf" target="_blank">VMware Horizon 6 3D Engineering Workloads Reference Architecture</a></li>
</ul>
<p style="text-align:justify;">(<strong>Note</strong>: The reference architecture refers to K1/K2 cards, therefore considering the latest updates and changes, refer to the latest release notes of Horizon View 7.x and nVIDIA GRID M6/10/60 guides)</p>
<h4 style="text-align:justify;"><strong>VMware Terminologies for Virtual GPU solutions</strong></h4>
<ul>
<li class="clear" style="text-align:justify;"><strong>NVIDIA GRID vGPU (shared GPU hardware acceleration)</strong> Available with vSphere 6.0 and later, this feature allows a physical GPU on an ESXi host to be shared among virtual machines. This feature offers flexible hardware-accelerated 3D profiles ranging from lightweight 3D task workers to high-end workstation graphics power users.</li>
<li class="clear" style="text-align:justify;"><strong>Virtual Dedicated Graphics Acceleration (vDGA)</strong> Available with vSphere 5.5 and later, this feature dedicates a single physical GPU on an ESXi host to a single virtual machine. Use this feature if you require high-end, hardware-accelerated workstation graphics.</li>
<li class="clear" style="text-align:justify;"><strong>Virtual Shared Graphics Acceleration (vSGA)</strong> Available with vSphere 5.1 and later, this feature allows multiple virtual machines to share the physical GPUs on ESXi hosts. This feature is suitable for mid-range 3D design, modeling, and multimedia applications.</li>
<li class="clear" style="text-align:justify;"><strong>Soft 3D Software-accelerated graphics</strong>, available with vSphere 5.0 and later, allows you to run DirectX 9 and OpenGL 2.1 applications without requiring a physical GPU. Use this feature for less demanding 3D applications such as Windows Aero themes, Microsoft Office 2010, and Google Earth.</li>
</ul>
<p><strong>VMware VMotion Capability:</strong> Because NVIDIA GRID vGPU and vDGA use PCI pass-through on the ESXi host, live VMotion is not supported. vSGA and Soft 3D support live VMotion.</p>
<h3><strong>Microsoft GPU References</strong></h3>
<ul>
<li><a href="https://blogs.technet.microsoft.com/enterprisemobility/2014/11/05/remotefx-vgpu-updates-in-windows-server-next/" target="_blank">RemoteFX vGPU Updates in Windows Server Next</a></li>
<li><a href="http://windowsitpro.com/windows-server-2016/remotefx-vs-dda-windows-server-2016" target="_blank">RemoteFX vs DDA in Windows Server 2016</a></li>
<li><a href="https://support.microsoft.com/en-au/kb/179113" target="_blank">How to Install latest version of DirectX and hotfixes on windows client</a></li>
</ul>
<p style="text-align:justify;"><strong>Note:</strong> Based on my search online, there are not proper official documentation by Microsoft on RemoteFX, GRID or otherwise. And the blogs are quite old and relies mostly on results gathered from various customer environment and user community.</p>
<h3><strong>Citrix GPU References</strong></h3>
<ul>
<li><a href="http://docs.citrix.com/en-us/xenapp-and-xendesktop/7-9/hdx/gpu-acceleration-desktop.html" target="_blank">GPU acceleration for Windows Desktop OS</a></li>
<li><a href="http://docs.citrix.com/en-us/xenapp-and-xendesktop/7-9/hdx/gpu-acceleration-server.html" target="_blank">GPU acceleration for Windows Server OS</a></li>
<li><a href="http://docs.citrix.com/content/dam/docs/en-us/xenserver/xenserver-7-0/downloads/xenserver-7-0-configuring-graphics.pdf" target="_blank">Configuring XenServer 7.0 for Graphics </a></li>
</ul>
<p><strong>Notes from Citrix docs:</strong></p>
<p>Support for NVIDIA Kepler architecture. HDX 3D Pro supports NVIDIA GRID cards (see NVIDIA GRID) for GPU pass-through and GPU sharing.</p>
<p>NVIDIA GRID vGPU enables multiple VMs to have simultaneous, direct access to a single physical GPU, using the same NVIDIA graphics drivers that are deployed on non-virtualized operating systems.</p>
<p>Support for VMware vSphere and VMware ESX using Virtual Direct Graphics Acceleration (vDGA) &#8211; You can use HDX 3D Pro with vDGA for both RDS and VDI workloads.</p>
