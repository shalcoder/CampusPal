"""
Model Export Script: PyTorch -> ONNX
Converts PyTorch models to ONNX format for edge deployment
"""
import torch
import torch.nn as nn
import onnx
from onnx import checker
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


class SimpleQueueDetector(nn.Module):
    """
    Simple CNN model for queue detection
    This is a placeholder - production model would be more sophisticated
    """
    def __init__(self):
        super().__init__()
        self.conv1 = nn.Conv2d(3, 16, kernel_size=3, stride=2, padding=1)
        self.conv2 = nn.Conv2d(16, 32, kernel_size=3, stride=2, padding=1)
        self.pool = nn.AdaptiveAvgPool2d((1, 1))
        self.fc = nn.Linear(32, 3)  # Output: queue_length, wait_time, crowdedness
    
    def forward(self, x):
        x = torch.relu(self.conv1(x))
        x = torch.relu(self.conv2(x))
        x = self.pool(x)
        x = x.view(x.size(0), -1)
        x = self.fc(x)
        return x


def export_model_to_onnx(
    model: nn.Module,
    output_path: str,
    input_shape: tuple = (1, 3, 224, 224),
    opset_version: int = 14
):
    """
    Export PyTorch model to ONNX format
    
    Args:
        model: PyTorch model to export
        output_path: Path to save ONNX model
        input_shape: Input tensor shape (batch, channels, height, width)
        opset_version: ONNX opset version
    """
    logger.info(f"Exporting model to ONNX: {output_path}")
    
    # Set model to eval mode
    model.eval()
    
    # Create dummy input
    dummy_input = torch.randn(input_shape)
    
    # Export to ONNX
    torch.onnx.export(
        model,
        dummy_input,
        output_path,
        opset_version=opset_version,
        input_names=['input'],
        output_names=['output'],
        dynamic_axes={
            'input': {0: 'batch_size'},
            'output': {0: 'batch_size'}
        }
    )
    
    logger.info(f"Model exported successfully to {output_path}")
    
    # Verify the ONNX model
    onnx_model = onnx.load(output_path)
    checker.check_model(onnx_model)
    logger.info("ONNX model verified successfully")
    
    return output_path


if __name__ == "__main__":
    # Example: Export queue detector model
    model = SimpleQueueDetector()
    
    output_path = "queue_detector.onnx"
    export_model_to_onnx(
        model=model,
        output_path=output_path,
        input_shape=(1, 3, 224, 224)
    )
    
    logger.info("Export completed!")
