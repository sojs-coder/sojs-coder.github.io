import { mount } from "svelte";
import Mockup from "./Mockup.svelte";
import { cl } from "./i18n.js";

mount(Mockup, { target: document.getElementById("app"), props: { t: cl } });
