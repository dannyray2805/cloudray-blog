---
title: "Part4: GPU-VDI deep dive – Types of 3D Rendering offered by Horizon View"
pubDate: 2013-07-05
description: "Software – Basic soft 3D (Enable 3D support under VM Edit Settings) Hardware – third-party GPU card configured on server hardware and then rendered via vSGA(one GPU to many users/VMs i.e. 1:n) or vDGA (one GPU to one user/VM i.e. 1:1) Automatic – By default, it takes software 3D "
category: "Enterprise Virtualization"
tags: ["ESXi","GPU","horizon view","NVIDIA","vSphere 5","Horizon","VMware View","vSphere"]
draft: false
---

<address><a href="/cloudray-blog/assets/wordpress/2013/07/gpu5.png"><img loading="lazy" width="515" height="140" class="size-full wp-image" id="i-1288" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/gpu5.png" srcset="/cloudray-blog/assets/wordpress/2013/07/gpu5.png 515w, /cloudray-blog/assets/wordpress/2013/07/gpu5.png 150w, /cloudray-blog/assets/wordpress/2013/07/gpu5.png 300w, /cloudray-blog/assets/wordpress/2013/07/gpu5.png 525w" sizes="auto, (max-width: 515px) 100vw, 515px" /></a></address>
<address><strong>Software </strong>– Basic soft 3D (Enable 3D support under VM Edit Settings)</address>
<address><strong>Hardware </strong>– third-party GPU card configured on server hardware and then rendered via vSGA(one GPU to many users/VMs i.e. 1:n) or vDGA (one GPU to one user/VM i.e. 1:1)</address>
<address><strong>Automatic </strong>– By default, it takes software 3D rendering. (Need validation)</address>
<address><strong>Manage using vSphere Client</strong><b> – </b>Rendering adjustment controlled/tweaked from vSphere client (Video memory + Enable 3D support)</address>
<address>If you change the 3D Renderer from hardware to software, then the GPU memory allocated to the VMs in the pool while it was set to hardware 3D Rendering, post the change to software, the allocated memory is released by the GPU. Post change to Software 3D Rendering:</address>
<address>~ # gpuvm</address>
<address>Xserver unix:0, GPU maximum memory 2076672KB</address>
<address>GPU memory left 2076672KB.</address>
<address><b>Manage using vSphere Client</b></address>
<address><a href="/cloudray-blog/assets/wordpress/2013/07/gpu6.png"><img loading="lazy" width="650" height="356" class="size-full wp-image" id="i-1290" alt="Image" src="/cloudray-blog/assets/wordpress/2013/07/gpu6.png" srcset="/cloudray-blog/assets/wordpress/2013/07/gpu6.png 650w, /cloudray-blog/assets/wordpress/2013/07/gpu6.png 150w, /cloudray-blog/assets/wordpress/2013/07/gpu6.png 300w, /cloudray-blog/assets/wordpress/2013/07/gpu6.png 682w" sizes="auto, (max-width: 650px) 100vw, 650px" /></a></address>
