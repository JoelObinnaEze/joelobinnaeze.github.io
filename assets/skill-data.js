const rasterion = ['Rasterion', 'projects/rasterion/index.html'];
const investigator = ['RTL Investigator', 'projects/rtl-detective/index.html'];
const silicon = ['SiliconLM', 'projects/siliconlm/index.html'];
const link = ['LinkForge', 'projects/linkforge/index.html'];
const soar = ['SOAR avionics', 'experience/soar/index.html'];

function section([title, page], id) {
  return [title, page + '#' + id];
}

export const work = {
  graphics: section(rasterion, 'signal-heading'),
  scanout: section(rasterion, 'memory-scanout'),
  timing: section(rasterion, 'verification'),
  rasterionV1: section(rasterion, 'v1-baseline'),
  trace: section(investigator, 'read-path'),
  arbiter: section(investigator, 'reduction'),
  formal: section(investigator, 'formal'),
  model: section(silicon, 'specialization'),
  inference: section(silicon, 'verification'),
  siliconTradeoffs: section(silicon, 'inference-trade-offs'),
  siliconTelemetry: section(silicon, 'telemetry-demo'),
  siliconAsic: section(silicon, 'asic'),
  siliconTiming: section(silicon, 'fpga-timing'),
  soc: section(link, 'contribution'),
  bus: section(link, 'soc-interconnect'),
  rasterionCdc: section(rasterion, 'cdc-waveform'),
  bench: section(link, 'bring-up'),
  firmware: section(soar, 'firmware'),
  testing: section(soar, 'validation'),
  telemetry: section(soar, 'telemetry'),
  machinery: ['Seasonal Impact Contracting', '#seasonal-impact'],
  review: ['Schematic review'],
  aradel: ['Aradel Holdings', '#aradel'],
  jl13: ['JL13 Concepts', '#jl13'],
  nsbe: ['NSBE UCalgary', '#nsbe'],
};

export const branches = [
  {
    name: 'FPGA design',
    icon: 'M5 5h14v14H5z M9 9h6v6H9z M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
    skills: {
      'SystemVerilog': {
        graphics: 'Built a tile-based triangle renderer that depth-tests pixels and drives a 640 × 480 display.',
        model: 'Generated SystemVerilog for a width-64 transformer with its trained weights compiled into the FPGA logic.',
        arbiter: 'Tested how a one-character change in an arbiter altered which client got memory access.',
      },
      'Clock-domain crossing': {
        rasterionCdc: 'Used asynchronous FIFOs across clock domains and verified transfer ordering, stalls, and reset recovery in simulation.',
      },
      'SDRAM': {
        scanout: 'Kept the display fed with 16-word read bursts while the renderer wrote to a second framebuffer.',
        trace: 'Traced a two-pixel shift to an incorrect word address in a test copy of the SDRAM adapter.',
      },
      'Memory arbitration': {
        scanout: 'Gave scanout priority when the pixel FIFO ran low to prevent display underflow.',
        arbiter: 'Reduced a failing arbitration test from 14 cycles to three while preserving the incorrect grant.',
      },
      'Timing closure': {
        timing: 'Met the 161.996 MHz controller and 80.998 MHz render constraints. Worst reported setup and hold slack were +0.115 ns and +0.074 ns.',
        siliconTiming: 'Closed the width-64 diagnostic build at 27 MHz with a post-route core Fmax of 55.70 MHz.',
      },
      'RISC-V integration': {
        bus: 'Integrated Ibex’s native instruction and data buses with shared RAM and registered MMIO responses.',
      },
      'Video output': {
        graphics: 'Drove a 640 × 480 monitor with RGB565 pixels from the FPGA’s SDRAM framebuffer.',
      },
    },
  },
  {
    name: 'Embedded firmware',
    icon: 'M2 13h5l3-9 4 16 3-9h5',
    skills: {
      'C/C++': {
        graphics: 'Wrote Pico H firmware that projects meshes and submits triangles over SPI.',
        soc: 'I’m writing bare-metal firmware to configure link tests and read back their results.',
      },
      'Bare-metal firmware': {
        bench: 'I’m sequencing link initialization, equalizer selection and error counting on an Ibex core.',
      },
      'STM32H7': {
        firmware: 'Added interrupt-driven radio support and fixed the startup order for the thermocouple and external flash.',
      },
      'RP2040': {
        graphics: 'Used the Pico H to rotate and project 3D meshes before sending them to the Tang Nano 20K.',
      },
      'SPI': {
        graphics: 'Sent triangle commands from the Pico H to the FPGA over 1 MHz SPI.',
      },
      'UART': {
        firmware: 'Added interrupt-driven UART7 support for the flight board radio.',
        siliconTelemetry: 'Sent an encoded four-reading sensor window over UART and captured the FPGA’s RISE reply.',
      },
      'MMIO': {
        bus: 'Mapped the capture and accelerator peripherals into the Ibex data bus and exercised them from bare-metal firmware in simulation.',
      },
      'Telemetry': {
        telemetry: 'Matched the Python codec to the board’s COBS framing and CRC-16 check.',
        machinery: 'Integrated GPS, runtime and on/off telemetry for field machinery.',
      },
    },
  },
  {
    name: 'RTL verification',
    icon: 'M3 17h4V7h5v10h4 M15 10l2 2 5-6 M3 21h18',
    skills: {
      'Verilator': {
        trace: 'Compared two FPGA captures against their simulations. Each matched on all 38 sampled cycles.',
        formal: 'Replayed a counterexample in four cycles to confirm a bug the directed test missed.',
      },
      'UVM': {
        arbiter: 'Used a separate UVM scoreboard to catch the same incorrect grant as the Python checker.',
      },
      'Formal verification': {
        formal: 'Checked four arbiter properties and found a sequence where scanout waited too long for service.',
      },
      'RTL testbenches': {
        timing: 'Used 22 self-checking SystemVerilog testbenches, two host C tests, and Python reference checks.',
        soc: 'I’m verifying the RTL that connects the processor to the wireline test peripherals.',
      },
      'RTL equivalence': {
        inference: 'Matched the integer reference on all 80 diagnostic prompts and all 384 telemetry requests on the FPGA.',
      },
      'Regression testing': {
        arbiter: 'Reduced the arbiter failure to a repeatable three-cycle test for checking proposed fixes.',
        telemetry: 'Added six Protobuf regression tests for the message codec.',
      },
      'Fault injection': {
        trace: 'Injected a one-word address error to check whether the tool could locate the first incorrect read.',
        testing: 'Simulated peripheral responses on a PC to reproduce a flight board startup bug.',
      },
    },
  },
  {
    name: 'Board bring-up',
    icon: 'M3 4h18v14H3z M8 21h8 M6 12h3l2-5 2 8 2-5 1 2h2',
    skills: {
      'Board bring-up': {
        firmware: 'Corrected peripheral initialization on the Rev2 flight control board.',
        rasterionV1: 'Programmed a Tang Nano 20K and checked its SDRAM using the board’s built-in memory test.',
      },
      'Board development': {
        soc: 'Supported collaborators with board development for LinkForge.',
      },
      'JTAG': {
        rasterionV1: 'Programmed the FPGA through the Tang Nano 20K’s onboard JTAG interface.',
      },
      'Altium': {
        review: 'I use Altium for schematic review during board bring-up.',
      },
      'Peripheral testing': {
        testing: 'Checked GPIO initialization, ADC conversion and timeout behavior, and UART transmit and receive.',
      },
      'Link validation': {
        bench: 'I’m building a repeatable test that compares PRBS error counts across equalizer presets.',
      },
      'Margin testing': {
        bench: 'I’m designing a controller to sweep phase and voltage and locate where link errors begin.',
      },
      'Fault diagnosis': {
        machinery: 'Traced motor phase loss to a burnt contactor under electrician supervision.',
        testing: 'Reproduced a startup fault on a PC by substituting simulated peripherals for board I/O.',
      },
    },
  },
  {
    name: 'AI acceleration',
    icon: 'M12 3 2 8l10 5 10-5z M2 12l10 5 10-5 M2 16l10 5 10-5',
    skills: {
      'CUDA': {
        soc: 'Supported collaborators with CUDA development for LinkForge.',
      },
      'Fixed-point inference': {
        siliconTradeoffs: 'Halved the logical key/value cache payload with four-bit storage while preserving diagnostic accuracy.',
      },
      'PyTorch': {
        model: 'Trained a width-64 transformer in PyTorch and exported its weights for hardware generation.',
      },
      'Model specialization': {
        model: 'Used rank-8 factors and fixed arithmetic to fit the diagnostic build in 11,717 packed LUT4 sites, with zero runtime reads of learned parameters.',
      },
      'Parallel datapaths': {
        siliconTradeoffs: 'Implemented a systolic prefill path that reduced core first-token latency by 4.0% on the representative diagnostic prompt.',
      },
      'ASIC physical design': {
        siliconAsic: 'Checked three routed SKY130 projection kernels. All three passed design rule and layout-versus-schematic checks.',
      },
      'Benchmarking': {
        siliconTradeoffs: 'Compared parallel and systolic builds on the board, measuring first-token latency and confirming that decode cycles stayed the same.',
      },
    },
  },
  {
    name: 'Software & data',
    icon: 'm8 6-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',
    skills: {
      'Python': {
        trace: 'Built the tool that checks Verilator transactions against a reference model and trims failing tests.',
        telemetry: 'Matched a Python telemetry codec to the embedded implementation.',
        aradel: 'Automated over 90% of manual data entry and validated 13,464 asset records for SAP import.',
      },
      'SQL': {
        jl13: 'Used SQL alongside monitoring data to diagnose production faults in MyAreaa.',
      },
      'AWS & Prometheus': {
        jl13: 'Used AWS, Prometheus and SQL to diagnose and resolve more than ten production issues.',
      },
      'React & TypeScript': {
        nsbe: 'I help build web tools for the University of Calgary chapter using React and TypeScript.',
      },
      'Firebase': {
        nsbe: 'I use Firebase alongside React and TypeScript for the chapter’s tools.',
      },
      'Data validation': {
        aradel: 'Validated 13,464 asset records before importing them into SAP.',
      },
      'Protobuf': {
        telemetry: 'Added six regression tests to check the telemetry message codec.',
      },
    },
  },
];
