import '../../../_comum.css';
import '../../modulo.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { iniciarScrollVideo } from '../../modulo.js';
import lut from './ritmo.json';

iniciarScrollVideo({ gsap, ScrollTrigger, lut });
