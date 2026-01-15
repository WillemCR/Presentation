import { Upload, AlertCircle, CheckCircle2, Zap, FileCheck } from 'lucide-react';
import { Card } from './ui/card';

export default function MetransferUploadSlide() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 min-h-[600px]">
      <h2 className="text-4xl font-bold text-slate-900 mb-2">Uitdaging #2</h2>
      <p className="text-xl text-slate-600 mb-8">Directe Chunked Uploads naar Backblaze B2</p>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <Card className="p-6 bg-red-50 border-2 border-red-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-red-500 p-3 rounded-lg">
              <AlertCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-red-900">Het Probleem</h3>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• Grote bestanden (500MB-1GB+) liepen tegen PHP-limieten aan</li>
            <li>• <code className="bg-red-100 px-2 py-0.5 rounded text-xs">upload_max_filesize</code> restricties</li>
            <li>• <code className="bg-red-100 px-2 py-0.5 rounded text-xs">max_execution_time</code> timeouts</li>
            <li>• <code className="bg-red-100 px-2 py-0.5 rounded text-xs">client_max_body_size</code> in Nginx</li>
            <li>• Zelfs met verhoogde limieten: onstabiel & traag</li>
          </ul>
        </Card>

        <Card className="p-6 bg-green-50 border-2 border-green-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="bg-green-500 p-3 rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-green-900">De Oplossing</h3>
            </div>
          </div>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• <strong>Directe chunked uploads</strong> naar B2</li>
            <li>• Chunks: min 5MB, max 10MB</li>
            <li>• Backend genereert presigned URLs per chunk</li>
            <li>• Browser uploadt direct naar B2</li>
            <li>• Geen PHP-processing of timeouts meer</li>
          </ul>
        </Card>
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-xl p-6 text-white mb-6">
        <h3 className="text-2xl font-semibold mb-4 flex items-center gap-3">
          <Upload className="w-6 h-6" />
          Upload Flow
        </h3>
        <ol className="space-y-3 text-purple-100">
          <li className="flex gap-3">
            <span className="bg-purple-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">1</span>
            <span>Gebruiker selecteert bestanden → frontend splitst in 5-10MB chunks</span>
          </li>
          <li className="flex gap-3">
            <span className="bg-purple-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">2</span>
            <span>Backend start multipart upload & genereert presigned URLs</span>
          </li>
          <li className="flex gap-3">
            <span className="bg-purple-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">3</span>
            <span>Browser uploadt elke chunk direct naar B2 (parallel)</span>
          </li>
          <li className="flex gap-3">
            <span className="bg-purple-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">4</span>
            <span>Na laatste chunk stuurt browser ETags naar backend</span>
          </li>
          <li className="flex gap-3">
            <span className="bg-purple-500 rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm">5</span>
            <span>Backend voltooit multipart upload → bestand klaar!</span>
          </li>
        </ol>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-100 rounded-lg p-4 border-l-4 border-blue-500">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-blue-700" />
            <h4 className="font-semibold text-blue-900">Geen Limieten</h4>
          </div>
          <p className="text-blue-800 text-sm">1-5 GB totaal uploaden zonder problemen</p>
        </div>

        <div className="bg-green-100 rounded-lg p-4 border-l-4 border-green-500">
          <div className="flex items-center gap-2 mb-2">
            <FileCheck className="w-5 h-5 text-green-700" />
            <h4 className="font-semibold text-green-900">Minimale Backend</h4>
          </div>
          <p className="text-green-800 text-sm">PHP handelt alleen JSON-requests af</p>
        </div>

        <div className="bg-purple-100 rounded-lg p-4 border-l-4 border-purple-500">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-5 h-5 text-purple-700" />
            <h4 className="font-semibold text-purple-900">Rotsvast</h4>
          </div>
          <p className="text-purple-800 text-sm">Geen timeouts, geen crashes</p>
        </div>
      </div>

      <div className="bg-slate-100 rounded-lg p-4 border-l-4 border-slate-500">
        <p className="text-slate-700 text-sm">
          <strong>Tech Stack:</strong> Laravel controller met AWS SDK v3 (B2 is S3-compatible), 
          presigned URLs, multipart upload, ETag verificatie, en <code className="bg-slate-200 px-2 py-0.5 rounded text-xs">completeMultipartUpload</code>
        </p>
      </div>
    </div>
  );
}
