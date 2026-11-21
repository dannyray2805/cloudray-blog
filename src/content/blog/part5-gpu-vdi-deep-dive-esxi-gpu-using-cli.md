---
title: "Part5: GPU-VDI deep dive – ESXi-GPU using CLI"
pubDate: 2013-07-05
description: "ESXi commands for NVIDIA GPU ESXi Commands Description gpuvm Show what VMs are using gpu(s) Esxcli software vib install –v /path-tovib/ name-of-vib.vib Loads the NVIDIA VIB esxcli software vib list | grep NVIDIA Verify NVIDIA vib is installed Esxcli system module load –module nvi"
category: "Enterprise Virtualization"
tags: ["ESXi","GPU","horizon view","NVIDIA","vSphere 5"]
draft: false
---

<address><strong>ESXi commands for NVIDIA GPU</strong></address>
<table width="577" border="1" cellspacing="0" cellpadding="0">
<tbody>
<tr>
<td style="text-align:justify;" valign="top" width="330">
<address><b>ESXi Commands</b></address>
</td>
<td style="text-align:justify;" valign="top" width="248">
<address><b>Description</b></address>
</td>
</tr>
<tr>
<td valign="top" width="330">
<address>gpuvm</address>
</td>
<td valign="top" width="248">
<address>Show what VMs are using gpu(s)</address>
</td>
</tr>
<tr>
<td valign="top" width="330">
<address>Esxcli software vib install –v /path-tovib/ name-of-vib.vib</address>
</td>
<td valign="top" width="248">
<address>Loads the NVIDIA VIB</address>
</td>
</tr>
<tr>
<td valign="top" width="330">
<address>esxcli software vib list | grep NVIDIA</address>
</td>
<td valign="top" width="248">
<address>Verify NVIDIA vib is installed</address>
</td>
</tr>
<tr>
<td valign="top" width="330">
<address>Esxcli system module load –module nvidia</address>
</td>
<td valign="top" width="248">
<address>Verify NVIDIA module loads</address>
</td>
</tr>
<tr>
<td valign="top" width="330">
<address>Esxcli hardware pci list –c 0x300 –m 0xff</address>
</td>
<td valign="top" width="248">
<address>Verify devices are present</address>
</td>
</tr>
<tr>
<td style="text-align:justify;" valign="top" width="330">
<address>nvidia-smi</address>
</td>
<td style="text-align:justify;" valign="top" width="248">
<address>General status of the GPU / driver version</address>
</td>
</tr>
</tbody>
</table>
<address><strong>GPUVM</strong></address>
<address>This command will show the list of View desktops (online/powered on), assigned/allocated certain amount (KB) of GPU memory equally across all the View desktops in the pool.</address>
<address>Example:</address>
<address>~ # gpuvm</address>
<address>Xserver unix:0, GPU maximum memory 2076672KB</address>
<address>        pid 24686, VM &#8220;viewfltg1&#8221;, reserved 131072KB of GPU memory.</address>
<address>        pid 24720, VM &#8220;viewfltg4&#8221;, reserved 131072KB of GPU memory.</address>
<address>        pid 24691, VM &#8220;viewfltg2&#8221;, reserved 131072KB of GPU memory.</address>
<address>        pid 24692, VM &#8220;viewfltg3&#8221;, reserved 131072KB of GPU memory.</address>
<address>        pid 25919, VM &#8220;viewfltg7&#8221;, reserved 131072KB of GPU memory.</address>
<address>        pid 25920, VM &#8220;viewfltg8&#8221;, reserved 131072KB of GPU memory.</address>
<address>        pid 25674, VM &#8220;viewfltg5&#8221;, reserved 131072KB of GPU memory.</address>
<address>        pid 25675, VM &#8220;viewfltg6&#8221;, reserved 131072KB of GPU memory.</address>
<address>        pid 52907, VM &#8220;viewfltg9&#8221;, reserved 131072KB of GPU memory.</address>
<address>        pid 53146, VM &#8220;viewfltg10&#8221;, reserved 131072KB of GPU memory.</address>
<address>        GPU memory left 765952KB.</address>
<address>~ #</address>
<address><strong>NVIDIA-SMI</strong></address>
<address>This command will tell you allocated VRAM, GPU temperature etc. More importantly it will show the %utilization of the GPU. The VM is idle. Hence Volatile GPU-Util shows 0%.</address>
<address>Example:</address>
<address>~ # nvidia-smi</address>
<address>Thu May  9 12:32:19 2013</address>
<address>+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;+</address>
<address>| NVIDIA-SMI 4.304.76   Driver Version: 304.76         |</address>
<address>|&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+</address>
<address>| GPU  Name                     | Bus-Id        Disp.  | Volatile Uncorr. ECC |</address>
<address>| Fan  Temp  Perf  Pwr:Usage/Cap| Memory-Usage         | GPU-Util  Compute M. |</address>
<address>|===============================+======================+======================|</address>
<address>|   0  Quadro 4000              | 0000:06:00.0     Off |                  N/A |</address>
<address>| 36%   40C   P12    N/A /  N/A |  12%  245MB / 2047MB |      <b>0%</b>      Default |</address>
<address>+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+</address>
<address>+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8211;+</address>
<address>| Compute processes:                                               GPU Memory |</address>
<address>|  GPU       PID  Process name                                     Usage      |</address>
<address>|=============================================================================|</address>
<address>|  No running compute processes found                                         |</address>
<address>+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8211;+</address>
<address><strong>WATCH NVIDIA-SMI</strong></address>
<address>This command will continually poll the GPU and display % utilization every 2 or 3 seconds (Real-time).</address>
<address>The VM is playing a YouTube video, the Volatile GPU-Util shows 32%. The values vary real-time.</address>
<address>Every 2s: nvidia-smi                                                                                      2013-05-09 12:41:15</address>
<address>Thu May  9 12:41:15 2013</address>
<address>+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;+</address>
<address>| NVIDIA-SMI 4.304.76   Driver Version: 304.76         |</address>
<address>|&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+</address>
<address>| GPU  Name                     | Bus-Id        Disp.  | Volatile Uncorr. ECC |</address>
<address>| Fan  Temp  Perf  Pwr:Usage/Cap| Memory-Usage         | GPU-Util  Compute M. |</address>
<address>|===============================+======================+======================|</address>
<address>|   0  Quadro 4000              | 0000:06:00.0     Off |                  N/A |</address>
<address>| 36%   40C   P12    N/A /  N/A |  12%  245MB / 2047MB |     <b>32%</b>      Default |</address>
<address>+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;-+</address>
<address>+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8211;+</address>
<address>| Compute processes:                                               GPU Memory |</address>
<address>|  GPU       PID  Process name                                     Usage      |</address>
<address>|=============================================================================|</address>
<address>|  No running compute processes found                                         |</address>
<address>+&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8212;&#8211;+</address>
<address><strong>/ETC/INIT.D/XORG&lt;space&gt;STATUS</strong></address>
<address>This command tells the status of the xorg service if running or not. This service must be running to get the GPU operational in the hypervisor.</address>
<address>~ # /etc/init.d/xorg status</address>
<address>Xorg is not running</address>
<address>~ # /etc/init.d/xorg status</address>
<address>Xorg is running</address>
<address>~ #</address>
<address><strong>/ETC/INIT.D/XORG&lt;space&gt;START</strong></address>
<address>~ # /etc/init.d/xorg start</address>
<address>Xorg0 started</address>
<address><strong>/ETC/INIT.D/XORG&lt;space&gt;RESTART</strong></address>
<address>~ # /etc/init.d/xorg restart</address>
<address>watchdog-Xorg0: Terminating watchdog process with PID 98577</address>
<address>Process 98600 stopped</address>
<address>Xorg0 started</address>
<address><strong>ESXCLI SOFTWARE VIB LIST | GREP NVIDIA</strong></address>
<address>This command shows the NVIDIA driver related information and also tells that the driver is installed in the hypervisor.</address>
<address>Example:</address>
<address>~ # esxcli software vib list | grep NVIDIA</address>
<address>NVIDIA-VMware_ESXi_5.1_Host_Driver  304.76-1OEM.510.0.0.802205          NVIDIA  VMwareAccepted    2013-05-07</address>
<address>~ #</address>
<address><strong>ESXCLI SYSTEM MODULE LIST | GREP NVIDIA</strong></address>
<address>This command confirms that the NVIDIA driver is successfully installed on the hypervisor.</address>
<address>~ # esxcli system module list | grep nvidia</address>
<address>nvidia                              true        true</address>
<address><strong>ESXCLI HARDWARE PCI LIST –C 0x300 –M 0xFF</strong></address>
<address>This command is used to verify if the NVIDIA driver has been installed and loaded successfully.</address>
<address>Example:</address>
<address>~ # esxcli hardware pci list -c 0x300 -m 0xff</address>
<address>000:006:00.0</address>
<address>   Address: 000:006:00.0</address>
<address>   Segment: 0x0000</address>
<address>   Bus: 0x06</address>
<address>   Slot: 0x00</address>
<address>   Function: 0x00</address>
<address>   VMkernel Name:</address>
<address>   Vendor Name: NVIDIA Corporation</address>
<address>   Device Name: NVIDIAQuadro 4000</address>
<address>   Configured Owner: Unknown</address>
<address>   Current Owner: VMkernel</address>
<address>   Vendor ID: 0x10de</address>
<address>   Device ID: 0x06dd</address>
<address>   SubVendor ID: 0x10de</address>
<address>   SubDevice ID: 0x0780</address>
<address>   Device Class: 0x0300</address>
<address>   Device Class Name: VGA compatible controller</address>
<address>   Programming Interface: 0x00</address>
<address>   Revision ID: 0xa3</address>
<address>   Interrupt Line: 0x0b</address>
<address>   IRQ: 11</address>
<address>   Interrupt Vector: 0xc0</address>
<address>   PCI Pin: 0x0f</address>
<address>   Spawned Bus: 0x00</address>
<address>   Flags: 0x0201</address>
<address>   Module ID: 73</address>
<address>   Module Name: nvidia</address>
<address>   Chassis: 0</address>
<address>   Physical Slot: 4</address>
<address>   Slot Description: CPU1 Slot1</address>
<address>   Passthru Capable: true</address>
<address>   Parent Device: PCI 0:0:2:0</address>
<address>   Dependent Device: PCI 0:0:2:0</address>
<address>   Reset Method: Bridge reset</address>
<address>   FPT Sharable: true</address>
<address>000:009:01.0</address>
<address>   Address: 000:009:01.0</address>
<address>   Segment: 0x0000</address>
<address>   Bus: 0x09</address>
<address>   Slot: 0x01</address>
<address>   Function: 0x00</address>
<address>   VMkernel Name:</address>
<address>   Vendor Name: Matrox Graphics, Inc.</address>
<address>   Device Name: MGA G200eW WPCM450</address>
<address>   Configured Owner: Unknown</address>
<address>   Current Owner: VMkernel</address>
<address>   Vendor ID: 0x102b</address>
<address>   Device ID: 0x0532</address>
<address>   SubVendor ID: 0x15d9</address>
<address>   SubDevice ID: 0x0630</address>
<address>   Device Class: 0x0300</address>
<address>   Device Class Name: VGA compatible controller</address>
<address>   Programming Interface: 0x00</address>
<address>   Revision ID: 0x0a</address>
<address>   Interrupt Line: 0x0a</address>
<address>   IRQ: 10</address>
<address>   Interrupt Vector: 0x39</address>
<address>   PCI Pin: 0x2f</address>
<address>   Spawned Bus: 0x00</address>
<address>   Flags: 0x0221</address>
<address>   Module ID: -1</address>
<address>   Module Name: None</address>
<address>   Chassis: 0</address>
<address>   Physical Slot: 34</address>
<address>   Slot Description:</address>
<address>   Passthru Capable: true</address>
<address>   Parent Device: PCI 0:0:30:0</address>
<address>   Dependent Device: PCI 0:0:30:0</address>
<address>   Reset Method: Bridge reset</address>
<address>   FPT Sharable: true</address>
<address>~ #</address>
